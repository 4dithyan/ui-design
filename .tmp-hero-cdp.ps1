param(
  [int]$Port = 9223,
  [string]$Url = 'http://127.0.0.1:5173/'
)

$ErrorActionPreference = 'Stop'

function Receive-CdpMessage {
  param([System.Net.WebSockets.ClientWebSocket]$Socket)

  $buffer = New-Object byte[] 65536
  $stream = [System.IO.MemoryStream]::new()
  do {
    $segment = [ArraySegment[byte]]::new($buffer)
    $result = $Socket.ReceiveAsync($segment, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
    $stream.Write($buffer, 0, $result.Count)
  } until ($result.EndOfMessage)

  $text = [Text.Encoding]::UTF8.GetString($stream.ToArray())
  $stream.Dispose()
  return $text | ConvertFrom-Json
}

$script:CommandId = 0
function Invoke-Cdp {
  param(
    [System.Net.WebSockets.ClientWebSocket]$Socket,
    [string]$Method,
    [hashtable]$Params = @{}
  )

  $script:CommandId += 1
  $id = $script:CommandId
  $payload = @{ id = $id; method = $Method; params = $Params } | ConvertTo-Json -Compress -Depth 20
  $bytes = [Text.Encoding]::UTF8.GetBytes($payload)
  $segment = [ArraySegment[byte]]::new($bytes)
  $null = $Socket.SendAsync($segment, [Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).GetAwaiter().GetResult()

  do {
    $message = Receive-CdpMessage -Socket $Socket
  } until ($message.id -eq $id)

  if ($message.error) {
    throw "CDP $Method failed: $($message.error.message)"
  }
  return $message.result
}

function Invoke-BrowserExpression {
  param(
    [System.Net.WebSockets.ClientWebSocket]$Socket,
    [string]$Expression
  )

  $response = Invoke-Cdp -Socket $Socket -Method 'Runtime.evaluate' -Params @{
    expression = $Expression
    returnByValue = $true
    awaitPromise = $true
  }
  if ($response.exceptionDetails) {
    throw ($response.exceptionDetails | ConvertTo-Json -Depth 20 -Compress)
  }
  return $response.result.value
}

$target = Invoke-RestMethod -Method Put -Uri "http://127.0.0.1:$Port/json/new?$([Uri]::EscapeDataString($Url))"
$socket = [System.Net.WebSockets.ClientWebSocket]::new()
$null = $socket.ConnectAsync([Uri]$target.webSocketDebuggerUrl, [Threading.CancellationToken]::None).GetAwaiter().GetResult()

try {
  Invoke-Cdp -Socket $socket -Method 'Page.enable' | Out-Null
  Invoke-Cdp -Socket $socket -Method 'Runtime.enable' | Out-Null
  Invoke-Cdp -Socket $socket -Method 'Console.enable' | Out-Null
  Invoke-Cdp -Socket $socket -Method 'Emulation.setDeviceMetricsOverride' -Params @{
    width = 1440
    height = 900
    deviceScaleFactor = 1
    mobile = $false
  } | Out-Null
  Invoke-Cdp -Socket $socket -Method 'Page.navigate' -Params @{ url = $Url } | Out-Null
  Start-Sleep -Seconds 4

  $metricsExpression = @'
(() => {
  const scenes = [...document.querySelectorAll('.hrh-scene')];
  const readLine = (line) => {
    const cs = getComputedStyle(line);
    const rect = line.getBoundingClientRect();
    return {
      text: line.textContent.trim(),
      fontFamily: cs.fontFamily,
      fontSize: cs.fontSize,
      fontWeight: cs.fontWeight,
      lineHeight: cs.lineHeight,
      letterSpacing: cs.letterSpacing,
      textAlign: cs.textAlign,
      textTransform: cs.textTransform,
      whiteSpace: cs.whiteSpace,
      x: Number(rect.x.toFixed(2)),
      y: Number(rect.y.toFixed(2)),
      width: Number(rect.width.toFixed(2)),
      height: Number(rect.height.toFixed(2)),
      transform: cs.transform
    };
  };
  const readScene = (scene) => [...scene.querySelectorAll(':scope > .hrh-line')].map(readLine);
  const dark = readScene(scenes[0]);
  const light = readScene(scenes[1]);
  const metricKeys = ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'textAlign', 'textTransform', 'whiteSpace'];
  const rowsMatch = dark.length === 2 && light.length === 2 && dark.every((line, row) =>
    metricKeys.every((key) => line[key] === light[row][key]) &&
    ['x', 'y', 'height'].every((key) => Math.abs(line[key] - light[row][key]) <= 0.02)
  );
  return {
    ready: document.querySelector('.hrh-root')?.dataset.ready,
    scenes: scenes.length,
    rowsMatch,
    light,
    dark,
    scrollY: window.scrollY,
    wipeVisibility: getComputedStyle(scenes[0].parentElement).visibility
  };
})()
'@

  $seenLight = @{}
  $seenDark = @{}
  $allMetricsMatched = $true
  $samples = @()

  for ($i = 0; $i -lt 40; $i += 1) {
    $sample = Invoke-BrowserExpression -Socket $socket -Expression $metricsExpression
    $lightKey = ($sample.light | ForEach-Object { $_.text }) -join ' / '
    $darkKey = ($sample.dark | ForEach-Object { $_.text }) -join ' / '
    $seenLight[$lightKey] = $true
    $seenDark[$darkKey] = $true
    $allMetricsMatched = $allMetricsMatched -and $sample.rowsMatch
    if ($samples.Count -eq 0 -or $samples[-1].lightKey -ne $lightKey -or $samples[-1].darkKey -ne $darkKey) {
      $samples += [pscustomobject]@{
        second = $i
        lightKey = $lightKey
        darkKey = $darkKey
        rowsMatch = $sample.rowsMatch
      }
    }
    if ($seenLight.Count -eq 3 -and $seenDark.Count -eq 3) { break }
    Start-Sleep -Seconds 1
  }

  $finalMetrics = Invoke-BrowserExpression -Socket $socket -Expression $metricsExpression
  $scrollResult = Invoke-BrowserExpression -Socket $socket -Expression @'
(() => {
  window.scrollTo(0, 240);
  return { scrollY: window.scrollY };
})()
'@
  Start-Sleep -Seconds 2
  $afterScroll = Invoke-BrowserExpression -Socket $socket -Expression @'
(() => ({
  scrollY: window.scrollY,
  wipeVisibility: getComputedStyle(document.querySelectorAll('.hrh-scene')[0].parentElement).visibility,
  groupVisibility: getComputedStyle(document.querySelector('.hrh-group')).visibility,
  bodyOverflowX: getComputedStyle(document.body).overflowX,
  documentWidth: document.documentElement.scrollWidth,
  viewportWidth: innerWidth
}))()
'@
  Invoke-BrowserExpression -Socket $socket -Expression 'window.scrollTo(0, 0); true' | Out-Null
  Start-Sleep -Seconds 1
  Invoke-BrowserExpression -Socket $socket -Expression @'
(() => {
  window.requestAnimationFrame = () => 0;
  const scenes = document.querySelectorAll('.hrh-scene');
  const wipeFace = scenes[0].parentElement.parentElement;
  const split = 'polygon(50% 0,100% 0,100% 100%,50% 100%)';
  wipeFace.style.visibility = 'visible';
  wipeFace.style.clipPath = split;
  const header = document.getElementById('wipe-header-overlay');
  if (header) {
    header.style.visibility = 'visible';
    header.style.clipPath = split;
    header.style.webkitClipPath = split;
  }
  return true;
})()
'@ | Out-Null
  Start-Sleep -Milliseconds 100

  $screenshot = Invoke-Cdp -Socket $socket -Method 'Page.captureScreenshot' -Params @{
    format = 'png'
    captureBeyondViewport = $false
  }
  $screenshotPath = Join-Path $env:TEMP 'growvity-hero-verified.png'
  [IO.File]::WriteAllBytes($screenshotPath, [Convert]::FromBase64String($screenshot.data))

  [pscustomobject]@{
    viewport = '1440x900'
    allMetricsMatched = $allMetricsMatched
    lightVariationsSeen = @($seenLight.Keys | Sort-Object)
    darkVariationsSeen = @($seenDark.Keys | Sort-Object)
    transitions = $samples
    finalMetrics = $finalMetrics
    afterScroll = $afterScroll
    screenshot = $screenshotPath
  } | ConvertTo-Json -Depth 20
}
finally {
  if ($socket.State -eq [Net.WebSockets.WebSocketState]::Open) {
    $null = $socket.CloseAsync([Net.WebSockets.WebSocketCloseStatus]::NormalClosure, 'done', [Threading.CancellationToken]::None).GetAwaiter().GetResult()
  }
  $socket.Dispose()
}
