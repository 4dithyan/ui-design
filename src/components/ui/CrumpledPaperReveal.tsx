"use client"

import * as React from "react"
import * as THREE from "three"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export type PaperStamp = { text: string; date?: string; color?: string }

type SheetBase = {
  label?: string
  paper?: string
}

export type LetterSheet = SheetBase & {
  kind: "letter"
  date?: string
  greeting?: string
  body: string[]
  closing?: string
  signature?: string
  ink?: string
}

export type PhotoSheet = SheetBase & {
  kind: "photo"
  image?: string
  alt?: string
  caption?: string
  date?: string
}

export type TypedSheet = SheetBase & {
  kind: "typed"
  letterhead: string
  tagline?: string
  date?: string
  greeting?: string
  body: string[]
  closing?: string
  signature?: string
  signer?: string
  stamp?: PaperStamp
}

export type PaperSheet = LetterSheet | PhotoSheet | TypedSheet

export interface CrumpledPaperRevealProps {
  sheets?: PaperSheet[]
  height?: string
  hint?: string | false
  className?: string
  onOpenChange?: (index: number) => void
}

export type StageLayout = {
  compact: boolean
  ball: number
  balls: { x: number; y: number }[]
  sheet: { w: number; h: number }
  open: { x: number; y: number }[]
}

export function layoutStage(W: number, H: number, n: number, aspect: number): StageLayout {
  const compact = W < 640
  const m = compact ? 14 : 36
  const cols = Math.max(1, Math.min(n, compact ? 3 : 5))
  const rows = Math.max(1, Math.ceil(n / cols))
  const cellW = (W - 2 * m) / cols
  const rowH = Math.min((H - 2 * m) / rows, compact ? 190 : 340)
  const ball = Math.round(Math.max(48, Math.min(cellW * (compact ? 0.72 : 0.5), rowH * 0.62, 168)))
  const balls = []
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols)
    const inRow = r === rows - 1 ? n - cols * (rows - 1) : cols
    const c = i - r * cols
    balls.push({ x: W / 2 + (c - (inRow - 1) / 2) * cellW, y: H / 2 + (r - (rows - 1) / 2) * rowH })
  }
  const openM = compact ? 14 : 12
  let sh = Math.min(H - 2 * openM, compact ? H * 0.88 : Math.max(H * 0.94, 340), 640)
  let sw = sh * aspect
  const maxOpenW = compact ? W - 2 * openM : W * 0.50
  if (sw > maxOpenW) {
    sw = maxOpenW
    sh = sw / aspect
  }
  const open = balls.map(() =>
    compact
      ? { x: W / 2, y: H / 2 }
      : { x: openM + sw / 2, y: H / 2 },
  )
  return { compact, ball, balls, sheet: { w: sw, h: sh }, open }
}

function clamp(v: number, a: number, b: number) {
  return v < a ? a : v > b ? b : v
}

const ASPECT = 1.35
const CW = 1400
const CH = 1040

function mulberry(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

let grainTile: HTMLCanvasElement | null = null
function grain() {
  if (grainTile) return grainTile
  const c = document.createElement("canvas")
  c.width = c.height = 256
  const g = c.getContext("2d")!
  const img = g.createImageData(256, 256)
  const r = mulberry(11)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (r() - 0.5) * 90
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v
    img.data[i + 3] = 255
  }
  g.putImageData(img, 0, 0)
  grainTile = c
  return c
}

function paperBase(ctx: CanvasRenderingContext2D, color: string, seed: number, fibre = 1) {
  const r = mulberry(seed)
  ctx.fillStyle = color
  ctx.fillRect(0, 0, CW, CH)

  const blot = document.createElement("canvas")
  blot.width = 14
  blot.height = 18
  const b = blot.getContext("2d")!
  for (let y = 0; y < 18; y++)
    for (let x = 0; x < 14; x++) {
      const v = Math.round(110 + r() * 60)
      b.fillStyle = "rgb(" + v + "," + (v - 6) + "," + (v - 16) + ")"
      b.fillRect(x, y, 1, 1)
    }
  ctx.save()
  ctx.globalAlpha = 0.05 * fibre
  ctx.globalCompositeOperation = "multiply"
  ctx.imageSmoothingEnabled = true
  ctx.drawImage(blot, 0, 0, CW, CH)
  ctx.restore()

  ctx.save()
  ctx.globalAlpha = 0.05
  ctx.globalCompositeOperation = "overlay"
  ctx.fillStyle = ctx.createPattern(grain(), "repeat")!
  ctx.fillRect(0, 0, CW, CH)
  ctx.restore()

  const edge = (x0: number, y0: number, x1: number, y1: number, rx: number, ry: number, rw: number, rh: number) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1)
    g.addColorStop(0, "rgba(0,40,70,0.08)")
    g.addColorStop(1, "rgba(0,40,70,0)")
    ctx.fillStyle = g
    ctx.fillRect(rx, ry, rw, rh)
  }
  edge(0, 0, 26, 0, 0, 0, 26, CH)
  edge(CW, 0, CW - 26, 0, CW - 26, 0, 26, CH)
  edge(0, 0, 0, 26, 0, 0, CW, 26)
  edge(0, CH, 0, CH - 26, 0, CH - 26, CW, 26)
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let line = ""
  for (const w of words) {
    const next = line ? line + " " + w : w
    if (ctx.measureText(next).width > maxW && line) {
      lines.push(line)
      line = w
    } else line = next
  }
  if (line) lines.push(line)
  return lines
}

function paintPhoto(ctx: CanvasRenderingContext2D, s: PhotoSheet, seed: number, img: HTMLImageElement | null) {
  paperBase(ctx, s.paper ?? "#ffffff", seed, 0.45)
  const m = 28
  const ix = m
  const iy = m
  const iw = CW - m * 2
  const ih = CH - m - 165
  ctx.save()
  if (img && img.naturalWidth) {
    const sc = Math.min(iw / img.naturalWidth, ih / img.naturalHeight)
    const dw = img.naturalWidth * sc
    const dh = img.naturalHeight * sc
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(ix, iy, iw, ih)
    ctx.drawImage(img, ix + (iw - dw) / 2, iy + (ih - dh) / 2, dw, dh)
  }
  ctx.restore()
  ctx.strokeStyle = "rgba(0, 40, 70, 0.16)"
  ctx.lineWidth = 2
  ctx.strokeRect(ix + 1, iy + 1, iw - 2, ih - 2)

  if (s.caption) {
    ctx.fillStyle = "#001a2e"
    ctx.font = "600 34px system-ui, -apple-system, sans-serif"
    const lines = wrap(ctx, s.caption, iw - 24)
    let cy = CH - 135
    for (const line of lines.slice(0, 2)) {
      ctx.fillText(line, ix + 12, cy)
      cy += 42
    }
  }
  if (s.date) {
    ctx.fillStyle = "#567790"
    ctx.font = "500 26px system-ui, -apple-system, sans-serif"
    ctx.fillText(s.date, ix + 12, CH - 54)
  }
}

function paintTyped(ctx: CanvasRenderingContext2D, s: TypedSheet, seed: number) {
  paperBase(ctx, s.paper ?? "#f8fbfe", seed, 0.7)
  const left = 96
  const right = CW - 96
  ctx.fillStyle = "#002846"
  ctx.font = "700 32px system-ui, -apple-system, sans-serif"
  ctx.fillText(s.letterhead.toUpperCase(), left, 130)
  if (s.tagline) {
    ctx.fillStyle = "#5eb2f2"
    ctx.font = "600 24px system-ui, -apple-system, sans-serif"
    ctx.fillText(s.tagline, left, 172)
  }
  ctx.fillStyle = "rgba(86, 119, 144, 0.2)"
  ctx.fillRect(left, 204, right - left, 2)

  let y = 275
  ctx.fillStyle = "#001a2e"
  ctx.font = "400 30px system-ui, -apple-system, sans-serif"
  for (const p of s.body) {
    for (const line of wrap(ctx, p, right - left)) {
      ctx.fillText(line, left, y)
      y += 48
    }
    y += 24
  }
}

function paintSheet(canvas: HTMLCanvasElement, s: PaperSheet, seed: number, img: HTMLImageElement | null) {
  const ctx = canvas.getContext("2d")!
  ctx.clearRect(0, 0, CW, CH)
  if (s.kind === "photo") paintPhoto(ctx, s, seed, img)
  else if (s.kind === "typed") paintTyped(ctx, s, seed)
}

function labelOf(s: PaperSheet) {
  if (s.label) return s.label
  if (s.kind === "photo") return "Performance report" + (s.caption ? ": " + s.caption : "")
  return s.kind === "typed" ? s.letterhead : "Report"
}

const SEG_X = 88
const SEG_Y = 110
const HALF_DIAG = Math.hypot(ASPECT / 2, 0.5)
const C0 = 0.55
const R_BALL = (HALF_DIAG * C0) / (0.95 * Math.PI)

function crumpleGeometry(seed: number) {
  const g = new THREE.PlaneGeometry(ASPECT, 1, SEG_X, SEG_Y)
  const pos = g.attributes.position
  const n = pos.count
  const r = mulberry(seed)
  const hx = ASPECT / 2
  const hy = 0.5

  const folds = Array.from({ length: 22 }, () => {
    const a = r() * Math.PI * 2
    return { nx: Math.cos(a), ny: Math.sin(a), c: (r() - 0.5) * 0.9, amp: (r() * 2 - 1) * (0.4 + r() * 0.6) }
  })
  const ridges = Array.from({ length: 170 }, () => {
    const a = r() * Math.PI * 2
    return {
      px: (r() - 0.5) * ASPECT * 1.1,
      py: (r() - 0.5) * 1.1,
      nx: Math.cos(a),
      ny: Math.sin(a),
      w: 0.024 + r() * 0.04,
      len: 0.06 + r() * 0.28,
      amp: r() * 2 - 1,
    }
  })
  const planes = (count: number, spread: number) =>
    Array.from({ length: count }, () => {
      const z = r() * 2 - 1
      const a = r() * Math.PI * 2
      const s = Math.sqrt(1 - z * z)
      return { x: s * Math.cos(a), y: s * Math.sin(a), z, c: (r() - 0.5) * spread, amp: r() * 2 - 1 }
    })
  const facetSets = [planes(10, 1.2), planes(60, 1.6), planes(170, 1.9)]

  const dir = new Float32Array(n * 2)
  const qBall = new Float32Array(n * 2)
  const layer = new Float32Array(n)
  const fold = new Float32Array(n)
  const crink = new Float32Array(n)
  const ball = new Float32Array(n)
  const ballSets = facetSets.map(() => new Float32Array(n))
  const delay = new Float32Array(n)
  const jit = new Float32Array(n * 2)

  for (let i = 0; i < n; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const L = Math.hypot(x, y)
    dir[i * 2] = L > 1e-6 ? x / L : 1
    dir[i * 2 + 1] = L > 1e-6 ? y / L : 0

    const a = x / hx
    const b = y / hy
    let rd = 0
    let phi = 0
    if (a * a > b * b) {
      rd = a
      phi = (Math.PI / 4) * (b / a)
    } else if (b !== 0) {
      rd = b
      phi = Math.PI / 2 - (Math.PI / 4) * (a / b)
    }
    qBall[i * 2] = rd * Math.cos(phi)
    qBall[i * 2 + 1] = rd * Math.sin(phi)
    delay[i] = Math.abs(rd)

    let f = 0
    for (const k of folds) f += k.amp * Math.abs(x * k.nx + y * k.ny - k.c)
    fold[i] = f
    let c = 0
    for (const k of ridges) {
      const d = (x - k.px) * k.nx + (y - k.py) * k.ny
      const al = (x - k.px) * -k.ny + (y - k.py) * k.nx
      const win = 1 - (al / k.len) ** 2
      if (win > 0) c += k.amp * Math.max(0, 1 - Math.abs(d) / k.w) * win
    }
    crink[i] = c
  }

  const tri = (v: number) => 1 - 4 * Math.abs((((v + 0.25) % 1) + 1) % 1 - 0.5)
  const saw = (v: number) => {
    const f = ((v % 1) + 1) % 1
    return f < 0.8 ? -1 + (f / 0.8) * 2 : 1 - ((f - 0.8) / 0.2) * 2
  }
  const pleats = Array.from({ length: 22 }, () => {
    const a = r() * Math.PI * 2
    const lam = 0.045 + r() * 0.16
    const turn = (r() - 0.5) * 1.0
    return { mx: Math.cos(a), my: Math.sin(a), nx: Math.cos(a + turn), ny: Math.sin(a + turn), lam, amp: lam * (0.04 + r() * 0.05), ph: r() }
  })
  const surf = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) {
    const qx0 = qBall[i * 2]
    const qy0 = qBall[i * 2 + 1]
    surf[i * 2] = qx0
    surf[i * 2 + 1] = qy0
    let wx = 0
    let wy = 0
    let h = 0
    for (const k of pleats) {
      const v = (qx0 * k.mx + qy0 * k.my) / k.lam + k.ph
      const t = saw(v)
      wx += k.amp * k.nx * t
      wy += k.amp * k.ny * t
      h += (k.amp / k.lam) * tri(v + 0.25)
    }
    qBall[i * 2] = qx0 + wx
    qBall[i * 2 + 1] = qy0 + wy
    layer[i] = h
  }
  for (let i = 0; i < n; i++) {
    const qx = surf[i * 2]
    const qy = surf[i * 2 + 1]
    const qd = Math.hypot(qx, qy)
    const th = qd * 0.95 * Math.PI
    const sx = qd > 1e-6 ? (Math.sin(th) * qx) / qd : 0
    const sy = qd > 1e-6 ? (Math.sin(th) * qy) / qd : 0
    const sz = Math.cos(th)
    facetSets.forEach((set, j) => {
      let hb = 0
      for (const k of set) hb += k.amp * Math.abs(sx * k.x + sy * k.y + sz * k.z - k.c)
      ballSets[j][i] = hb
    })
  }
  for (let i = 0; i < n * 2; i++) qBall[i] *= HALF_DIAG

  const norm = (arr: Float32Array) => {
    let mean = 0
    for (let i = 0; i < n; i++) mean += arr[i]
    mean /= n
    let max = 1e-6
    for (let i = 0; i < n; i++) max = Math.max(max, Math.abs(arr[i] - mean))
    for (let i = 0; i < n; i++) arr[i] = (arr[i] - mean) / max
  }
  norm(fold)
  norm(crink)
  norm(layer)
  ballSets.forEach(norm)
  for (let i = 0; i < n; i++) ball[i] = ballSets[0][i] * 0.8 + ballSets[1][i] * 0.45 + ballSets[2][i] * 0.2
  const crease = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    crease[i] = fold[i] * 0.65 + crink[i] * 0.45
    delay[i] = Math.min(1, Math.max(0, delay[i] * 0.78 + (0.5 + layer[i] * 0.5) * 0.1 + (0.5 - crease[i] * 0.5) * 0.12))
    jit[i * 2] = dir[i * 2 + 1] * crink[i] + dir[i * 2] * fold[i] * 0.4
    jit[i * 2 + 1] = -dir[i * 2] * crink[i] + dir[i * 2 + 1] * fold[i] * 0.4
  }

  g.setAttribute("aQBall", new THREE.BufferAttribute(qBall, 2))
  g.setAttribute("aLayer", new THREE.BufferAttribute(layer, 1))
  g.setAttribute("aCrease", new THREE.BufferAttribute(crease, 1))
  g.setAttribute("aBall", new THREE.BufferAttribute(ball, 1))
  g.setAttribute("aDelay", new THREE.BufferAttribute(delay, 1))
  g.setAttribute("aJit", new THREE.BufferAttribute(jit, 2))
  return g
}

const SHEET_VERT = /* glsl */ `
uniform float uT;
uniform float uK;
uniform float uRB;
uniform vec2 uSquash;
attribute vec2 aQBall;
attribute float aLayer;
attribute float aCrease;
attribute float aBall;
attribute float aDelay;
attribute vec2 aJit;
varying vec2 vUv;
varying vec3 vWorld;
varying float vBallness;
varying float vCrease;
void main() {
  const float SPREAD = 0.38;
  float p = clamp(uT * (1.0 + SPREAD) - aDelay * SPREAD, 0.0, 1.0);
  float u = 1.0 - (1.0 - p) * (1.0 - p);
  float relax = smoothstep(0.42, 1.0, uT);
  float c = mix(mix(${C0.toFixed(3)}, 0.9, smoothstep(0.04, 0.8, p)), 1.0, relax);
  float k = uK * pow(1.0 - u, 2.2);
  vec2 q = mix(aQBall, position.xy, u);
  float L = length(q) * c;
  vec2 dir = q / max(length(q), 1e-6);
  float th = min(L * k, 3.1);
  vec3 P = k > 1e-4 ? vec3(dir * sin(th) / k, (cos(th) - 1.0) / k) : vec3(dir * L, -0.5 * L * L * k);
  vec3 N = vec3(dir * sin(th), cos(th));
  float ballness = pow(1.0 - u, 1.5);
  float aw = mix(0.22 * uRB, 0.065, smoothstep(0.0, 0.45, p));
  aw = mix(aw, 0.0055, relax);
  P += N * (aBall * 0.36 * uRB * ballness + aLayer * 0.09 * uRB * ballness + aCrease * aw);
  P.xy += aJit * 0.022 * (1.0 - relax) * (1.0 - ballness * 0.7);
  P.z += uRB * (1.0 - u);
  P.xy *= mix(uSquash, vec2(1.0), u);
  vBallness = ballness;
  vCrease = mix(aCrease, aBall, ballness);
  vUv = uv;
  vec4 w = modelMatrix * vec4(P, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`

const SHEET_FRAG = /* glsl */ `
uniform sampler2D uMap;
uniform vec3 uBack;
uniform float uAlpha;
uniform float uGloss;
uniform vec3 uCam;
varying vec2 vUv;
varying vec3 vWorld;
varying float vBallness;
varying float vCrease;
void main() {
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  vec3 V = normalize(uCam - vWorld);
  if (dot(n, V) < 0.0) n = -n;
  vec3 tex = texture2D(uMap, vUv).rgb;
  vec3 base = gl_FrontFacing ? tex : mix(uBack, tex, 0.16);
  vec3 L = normalize(vec3(-0.38, 0.5, 0.78));
  float ndl = dot(n, L);
  float diff = clamp((ndl + 0.18) / 1.18, 0.0, 1.0);
  float hemi = 0.5 + 0.5 * n.y;
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(n, H), 0.0), 48.0) * uGloss;
  float ao = mix(1.0, 0.84 + 0.16 * smoothstep(-0.8, 0.5, vCrease), vBallness);
  float rim = mix(1.0, 0.9 + 0.1 * clamp(dot(n, V), 0.0, 1.0), vBallness);
  vec3 col = base * (0.56 + 0.5 * diff + 0.04 * hemi) * ao * rim + spec;
  gl_FragColor = vec4(col, uAlpha);
}
`

const SHADOW_VERT = /* glsl */ `
uniform vec2 uSize;
varying vec2 vP;
void main() {
  vP = position.xy * uSize;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 0.0, 1.0);
}
`

const SHADOW_FRAG = /* glsl */ `
uniform vec2 uHalf;
uniform float uRad;
uniform vec4 uC;
uniform vec4 uA;
uniform float uAlpha;
varying vec2 vP;
float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  float dc = box(vP - uC.xy, uHalf, uRad);
  float da = box(vP - uA.xy, uHalf, uRad);
  float a = uC.w * (1.0 - smoothstep(-uC.z * 0.6, uC.z, dc)) + uA.w * (1.0 - smoothstep(-uA.z * 0.5, uA.z, da));
  gl_FragColor = vec4(0.0, 0.16, 0.27, a * uAlpha);
}
`

type SheetState = {
  t: number
  drop: number
  hop: number
  fade: number
  tiltX: number
  tiltY: number
  shown: boolean
}

type Engine = {
  target: (i: number) => void
  tilt: (i: number, nx: number, ny: number) => void
  layout: (l: StageLayout, W: number, H: number) => void
  dispose: () => void
}

function createEngine(
  host: HTMLDivElement,
  sheets: PaperSheet[],
  canvases: HTMLCanvasElement[],
  reduced: boolean,
): Engine | null {
  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: false })
  } catch {
    return null
  }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.autoClear = false
  renderer.setClearColor(0x000000, 0)
  const el = renderer.domElement
  el.style.position = "absolute"
  el.style.inset = "0"
  el.style.width = "100%"
  el.style.height = "100%"
  el.style.pointerEvents = "none"
  host.appendChild(el)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(24, 1, 10, 20000)
  const aniso = renderer.capabilities.getMaxAnisotropy()

  const items = sheets.map((s, i) => {
    const seed = 1013 + i * 7919
    const r = mulberry(seed + 5)
    const tex = new THREE.CanvasTexture(canvases[i])
    tex.colorSpace = THREE.NoColorSpace
    tex.anisotropy = aniso
    tex.generateMipmaps = true
    tex.minFilter = THREE.LinearMipmapLinearFilter
    const uniforms = {
      uT: { value: 0 },
      uK: { value: 1 / R_BALL },
      uRB: { value: R_BALL },
      uSquash: { value: new THREE.Vector2(0.96 + r() * 0.08, 1.04 + r() * 0.12) },
      uMap: { value: tex as THREE.Texture },
      uBack: { value: new THREE.Color(s.paper ?? "#f2f6fa") },
      uAlpha: { value: 1 },
      uGloss: { value: s.kind === "photo" ? 0.18 : 0.05 },
      uCam: { value: new THREE.Vector3() },
    }
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: SHEET_VERT,
      fragmentShader: SHEET_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
    })
    const mesh = new THREE.Mesh(crumpleGeometry(seed), mat)
    mesh.frustumCulled = false
    scene.add(mesh)

    const su = {
      uSize: { value: new THREE.Vector2(1, 1) },
      uHalf: { value: new THREE.Vector2(1, 1) },
      uRad: { value: 1 },
      uC: { value: new THREE.Vector4() },
      uA: { value: new THREE.Vector4() },
      uAlpha: { value: 1 },
    }
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.ShaderMaterial({
        uniforms: su,
        vertexShader: SHADOW_VERT,
        fragmentShader: SHADOW_FRAG,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      }),
    )
    shadow.renderOrder = -10
    shadow.frustumCulled = false
    scene.add(shadow)

    const state: SheetState = { t: 0, drop: reduced ? 0 : 1, hop: 0, fade: 0, tiltX: 0, tiltY: 0, shown: reduced }
    const rest = {
      rx: (r() - 0.5) * 0.8,
      ry: (r() - 0.5) * 0.8,
      rz: (r() - 0.5) * Math.PI * 1.6,
      fz: (r() - 0.5) * 0.035,
      side: r() < 0.5 ? -1 : 1,
    }
    return { mesh, mat, uniforms, shadow, su, tex, state, rest }
  })

  let L: StageLayout | null = null
  let W = 1
  let H = 1
  let raf = 0
  let running = true
  let activeTarget = -1
  const start = performance.now()

  const frame = () => {
    raf = requestAnimationFrame(frame)
    if (!running || !L) return
    const time = (performance.now() - start) / 1000
    renderer.clear()
    let top = -1
    let topT = 0.0005
    items.forEach((it, i) => {
      const { state: s, rest, mesh, uniforms, su } = it
      const lay = L!
      const b = lay.balls[i]
      const o = lay.open[i]
      const e = s.t
      const Hs = lay.sheet.h
      const lift = Math.sin(Math.PI * e) * 0.14 * Hs
      const ballScale = lay.ball / (2 * R_BALL * 1.12)
      const grow = Math.min(1, Math.max(0, (e - 0.2) / 0.72))
      const scale = reduced ? (s.fade > 0.5 ? Hs : ballScale) : ballScale + (Hs - ballScale) * grow * grow * (3 - 2 * grow)
      const idle = reduced ? 0 : 1 - e
      const bx = b.x + rest.side * s.drop * 90
      const by = b.y - s.drop * 30
      mesh.position.set(bx + (o.x - bx) * e - W / 2, H / 2 - (by + (o.y - by) * e), lift + s.drop * 620 + s.hop * 26)
      mesh.scale.setScalar(scale)
      mesh.rotation.set(
        rest.rx * (1 - e) + Math.sin(Math.PI * e) * 0.32 * rest.side + s.tiltX * e + Math.sin(time * 0.5 + i * 1.7) * 0.03 * idle,
        rest.ry * (1 - e) + s.tiltY * e + Math.cos(time * 0.4 + i) * 0.04 * idle,
        (rest.rz + s.drop * 2.6 * rest.side) * (1 - e) + rest.fz * e,
      )
      uniforms.uT.value = reduced ? 0 : e
      const hiddenOther = activeTarget >= 0 && i !== activeTarget
      uniforms.uAlpha.value = hiddenOther ? 0 : (reduced ? 1 - s.fade : 1)
      uniforms.uCam.value.copy(camera.position)
      mesh.visible = !hiddenOther && s.shown && uniforms.uAlpha.value > 0.002

      const D = lay.ball
      const k = reduced ? 0 : e * e * (3 - 2 * e)
      const kr = reduced ? 0 : Math.max(0, (e - 0.55) / 0.45) ** 2
      const hw = D * 0.4 + (lay.sheet.w / 2 - D * 0.4) * k
      const hh = D * 0.43 + (lay.sheet.h / 2 - D * 0.43) * k
      const air = lift / Hs + s.drop * 0.9 + s.hop * 0.08
      su.uHalf.value.set(hw, hh)
      su.uRad.value = Math.min(hw, hh) * (1 - kr) + 4 * kr
      su.uC.value.set(D * 0.05 + (2 - D * 0.05) * k + air * 40, -(D * 0.08 + (4 - D * 0.08) * k) - air * 50, D * 0.09 + (3 - D * 0.09) * k + air * 60, (0.46 - 0.2 * k) * (1 - Math.min(1, air * 1.6)))
      su.uA.value.set(D * 0.12 + (6 - D * 0.12) * k + air * 70, -(D * 0.17 + (14 - D * 0.17) * k) - air * 90, D * 0.3 + (28 - D * 0.3) * k + air * 120, (0.22 - 0.05 * k) * (1 - Math.min(0.85, air * 1.4)))
      const ext = Math.max(hw, hh) * 2 + 400
      su.uSize.value.set(ext, ext)
      su.uAlpha.value = !hiddenOther && s.shown ? 1 : 0
      it.shadow.position.set(mesh.position.x, mesh.position.y, 0)
      it.shadow.visible = !hiddenOther && s.shown
      if (s.t > topT) {
        topT = s.t
        top = i
      }
    })
    if (reduced) top = -1
    const mesh = items.map((it) => it.mesh.visible)
    const shade = items.map((it) => it.shadow.visible)
    const pass = (m: (i: number) => boolean, sh: boolean) => {
      items.forEach((it, i) => {
        it.mesh.visible = mesh[i] && m(i)
        it.shadow.visible = shade[i] && sh
      })
      renderer.render(scene, camera)
    }
    pass(() => false, true)
    pass((i) => i !== top, false)
    if (top >= 0) {
      renderer.clearDepth()
      pass((i) => i === top, false)
    }
  }
  raf = requestAnimationFrame(frame)

  const st = ScrollTrigger.create({
    trigger: host,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => {
      running = self.isActive
    },
  })

  return {
    target(i) {
      activeTarget = i
      items.forEach((it, j) => {
        const to = j === i ? 1 : 0
        if (reduced) {
          gsap.to(it.state, { fade: to, duration: 0.45, ease: "sine.inOut", overwrite: "auto" })
          return
        }
        const d = Math.abs(it.state.t - to)
        if (d < 1e-4) return
        gsap.to(it.state, {
          t: to,
          duration: (to ? 1.15 : 0.9) * Math.max(0.45, d),
          ease: to ? "power2.inOut" : "power3.inOut",
          overwrite: "auto",
        })
        if (!to) gsap.to(it.state, { tiltX: 0, tiltY: 0, duration: 0.5, overwrite: "auto" })
      })
    },
    tilt(i, nx, ny) {
      const it = items[i]
      if (!it || reduced) return
      gsap.to(it.state, { tiltX: -ny * 0.07, tiltY: nx * 0.09, duration: 0.6, ease: "power2.out", overwrite: "auto" })
    },
    layout(l, w, h) {
      const first = !L
      L = l
      W = w
      H = h
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.position.set(0, 0, h / 2 / Math.tan(THREE.MathUtils.degToRad(12)))
      camera.near = 10
      camera.far = camera.position.z * 4
      camera.updateProjectionMatrix()
      if (first && !reduced) intro()
    },
    dispose() {
      cancelAnimationFrame(raf)
      st.kill()
      items.forEach((it) => {
        gsap.killTweensOf(it.state)
        it.mesh.geometry.dispose()
        it.mat.dispose()
        it.tex.dispose()
        it.shadow.geometry.dispose()
        ;(it.shadow.material as THREE.Material).dispose()
      })
      renderer.dispose()
      el.remove()
    },
  }

  function intro() {
    const play = () => {
      const tl = gsap.timeline()
      items.forEach((it, i) => {
        const at = i * 0.16
        tl.call(() => {
          it.state.shown = true
        }, undefined, at)
        tl.to(it.state, { drop: 0, duration: 0.72, ease: "power2.in" }, at)
        tl.to(it.state, { hop: 1, duration: 0.16, ease: "power1.out" }, at + 0.72)
        tl.to(it.state, { hop: 0, duration: 0.22, ease: "power1.in" }, at + 0.88)
      })
      const first = items[0]
      if (first)
        tl.to(first.state, { t: 0.12, duration: 0.55, ease: "sine.inOut", yoyo: true, repeat: 1 }, "+=0.25")
    }
    ScrollTrigger.create({ trigger: host, start: "top 80%", once: true, onEnter: play })
  }
}

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger)

export function CrumpledPaperReveal({
  sheets = [],
  height = "520px",
  hint = "Hover a report to smooth it out · click to keep it open",
  className = "",
  onOpenChange,
}: CrumpledPaperRevealProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const glRef = React.useRef<HTMLDivElement>(null)
  const engineRef = React.useRef<Engine | null>(null)
  const pinnedRef = React.useRef(false)
  const paintedRef = React.useRef<HTMLCanvasElement[]>([])
  const [layout, setLayout] = React.useState<StageLayout | null>(null)
  const [open, setOpen] = React.useState(-1)
  const [mode, setMode] = React.useState<"gl" | "reduced" | "flat">("gl")
  const [ready, setReady] = React.useState(false)
  const [touched, setTouched] = React.useState(false)
  const uid = React.useId().replace(/:/g, "")

  const key = JSON.stringify(sheets)

  React.useEffect(() => {
    const root = rootRef.current
    const host = glRef.current
    if (!root || !host) return
    let disposed = false
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const canvases = sheets.map(() => {
      const c = document.createElement("canvas")
      c.width = CW
      c.height = CH
      return c
    })
    let engine: Engine | null = null
    let ro: ResizeObserver | null = null

    const images = sheets.map((s) => {
      if (s.kind !== "photo" || !s.image) return Promise.resolve(null)
      return new Promise<HTMLImageElement | null>((res) => {
        const img = new Image()
        if (!s.image!.startsWith("data:")) img.crossOrigin = "anonymous"
        img.onload = () => res(img)
        img.onerror = () => res(null)
        img.src = s.image!
      })
    })

    Promise.all(images).then((imgs) => {
      if (disposed) return
      sheets.forEach((s, i) => paintSheet(canvases[i], s, 1013 + i * 7919, imgs[i]))
      paintedRef.current = canvases
      engine = createEngine(host, sheets, canvases, reduced)
      engineRef.current = engine
      const m = engine ? (reduced ? "reduced" : "gl") : "flat"
      setMode(m)
      const place = () => {
        const r = root.getBoundingClientRect()
        if (r.width < 2 || r.height < 2) return
        const l = layoutStage(r.width, r.height, sheets.length, ASPECT)
        engine?.layout(l, r.width, r.height)
        setLayout(l)
      }
      place()
      ro = new ResizeObserver(place)
      ro.observe(root)
      setReady(true)
    })

    return () => {
      disposed = true
      ro?.disconnect()
      engine?.dispose()
      engineRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  React.useEffect(() => {
    engineRef.current?.target(open)
    onOpenChange?.(open)
  }, [open, mode, onOpenChange])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        pinnedRef.current = false
        setOpen(-1)
      }
    }
    let downPos: { x: number; y: number } | null = null
    const onDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY }
    }
    const onUp = (e: PointerEvent) => {
      if (!downPos) return
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y)
      downPos = null
      if (dist > 10) return
      const t = e.target as HTMLElement | null
      if (t && t.closest("[data-cpr-sheet]")) return
      pinnedRef.current = false
      setOpen(-1)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onDown)
    window.addEventListener("pointerup", onUp)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
    }
  }, [])

  const show = (i: number) => {
    setOpen(i)
    if (i >= 0) setTouched(true)
  }

  return (
    <div
      ref={rootRef}
      className={"cpr-stage " + className}
      style={{
        position: "relative",
        isolation: "isolate",
        width: "100%",
        overflow: "hidden",
        height,
      }}
    >
      <div ref={glRef} aria-hidden style={{ position: "absolute", inset: 0 }} />

      {mode !== "gl" &&
        layout &&
        sheets.map((_, i) => {
          const isOpen = open === i
          const o = layout.open[i]
          const b = layout.balls[i]
          const flatBall = mode === "flat" && !isOpen
          const w = flatBall ? layout.ball * 0.8 : layout.sheet.w
          const h = flatBall ? layout.ball : layout.sheet.h
          const cx = flatBall ? b.x : o.x
          const cy = flatBall ? b.y : o.y
          return (
            <canvas
              key={i}
              aria-hidden
              ref={(c) => {
                const src = paintedRef.current[i]
                if (c && src && !c.dataset.painted) {
                  c.getContext("2d")?.drawImage(src, 0, 0, c.width, c.height)
                  c.dataset.painted = "1"
                }
              }}
              width={CW / 2}
              height={CH / 2}
              style={{
                position: "absolute",
                pointerEvents: "none",
                left: cx - w / 2,
                top: cy - h / 2,
                width: w,
                height: h,
                maxWidth: "none",
                opacity: ready && (isOpen || mode === "flat") ? 1 : 0,
                zIndex: isOpen ? 15 : 5,
                boxShadow: "0 18px 40px -18px rgba(0,40,70,0.35)",
                transition: "opacity 0.5s ease-out",
                transform: flatBall ? "rotate(" + (i % 2 ? 6 : -5) + "deg)" : undefined,
              }}
            />
          )
        })}

      {layout &&
        sheets.map((s, i) => {
          const isOpen = open === i
          const b = layout.balls[i]
          const o = layout.open[i]
          const rect = isOpen
            ? { x: o.x - layout.sheet.w / 2, y: o.y - layout.sheet.h / 2, w: layout.sheet.w, h: layout.sheet.h }
            : { x: b.x - layout.ball * 0.55, y: b.y - layout.ball * 0.6, w: layout.ball * 1.1, h: layout.ball * 1.2 }
          return (
            <button
              key={i}
              type="button"
              data-cpr-sheet=""
              aria-label={labelOf(s)}
              aria-expanded={isOpen}
              aria-controls={uid + "-" + i}
              style={{
                position: "absolute",
                cursor: "pointer",
                appearance: "none",
                border: 0,
                background: "transparent",
                padding: 0,
                outline: "none",
                borderRadius: isOpen ? "3px" : "9999px",
                left: rect.x,
                top: rect.y,
                width: rect.w,
                height: rect.h,
                zIndex: isOpen ? 20 : 10,
              }}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse" || open !== i) return
                const r = e.currentTarget.getBoundingClientRect()
                engineRef.current?.tilt(i, ((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1)
              }}
              onClick={() => {
                if (open === i && pinnedRef.current) {
                  pinnedRef.current = false
                  setOpen(-1)
                } else {
                  pinnedRef.current = true
                  show(i)
                }
              }}
            />
          )
        })}

      {hint !== false && (
        <p
          aria-hidden
          style={{
            pointerEvents: "none",
            position: "absolute",
            left: 0,
            right: 0,
            bottom: "1rem",
            textAlign: "center",
            fontSize: "0.85rem",
            color: "var(--storm)",
            opacity: ready && !touched ? 1 : 0,
            transition: "opacity 0.7s ease",
            margin: 0,
          }}
        >
          {hint}
        </p>
      )}
    </div>
  )
}

export default CrumpledPaperReveal
