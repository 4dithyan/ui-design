import React from 'react';
import BackgroundBoxes from './BackgroundBoxes.jsx';
import { SWING, stepSwing, rightOfLine, angleFrom, pumpTorque, spanOf, hiddenSide } from './ui/pendulum-wipe-hero';
import ReadingMorphCard from './ui/reading-morph-card';

/**
 * HelixRibbonHero — 3D helix ribbon scroll-storytelling hero adapted for Growvity.
 * Theme: Navy #002846 | Sky blue #5eb2f2 | Storm #567790 | Pale blue #baddef
 */

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@500;600;700&display=swap';
const IMG = 'https://kedhar-components.pages.dev/helix-ribbon-hero/';

const DEFAULT_PROJECTS = [
  { src: '/services/service-01.svg', title: 'Website Design & Development' },
  { src: '/services/service-02.svg', title: 'E-commerce & Shopify' },
  { src: '/services/service-03.svg', title: 'Mobile Applications' },
  { src: '/services/service-04.svg', title: 'Digital Marketing & Advertising' },
  { src: '/services/service-05.svg', title: 'SEO, GEO & Search Visibility' },
  { src: '/services/service-06.svg', title: 'AI Agents & Automation' },
  { src: '/services/service-01.svg', title: 'Website Design & Development' },
  { src: '/services/service-02.svg', title: 'E-commerce & Shopify' },
  { src: '/services/service-03.svg', title: 'Mobile Applications' },
  { src: '/services/service-04.svg', title: 'Digital Marketing & Advertising' },
  { src: '/services/service-05.svg', title: 'SEO, GEO & Search Visibility' },
  { src: '/services/service-06.svg', title: 'AI Agents & Automation' },
];

const DEFAULT_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Results', href: '#results' },
  { label: 'Contact', href: '#contact' },
];

export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const seg = (p, a, b) => clamp01((p - a) / (b - a));
export const easeInOut = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const easeSine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);

export const PHASE = {
  bio: [0, 0.06],
  split: [0.08, 0.36],
  helix: [0.02, 0.62],
  grid: [0.53, 0.63],
  gridStagger: 0.026,
  gridScroll: [0.8, 1],
  calmOut: [0.04, 0.2],
  calmIn: [0.42, 0.58],
};

export const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 };

export function headline(p) {
  const t = easeInOut(seg(p, PHASE.split[0], PHASE.split[1]));
  return { l1: t, l2: -t, gone: t >= 1 };
}

export function helix(p) {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1]);
  return {
    rise: easeSine(t) * 0.35 + t * 0.65,
    spin: -0.85 * Math.PI + t * 2.1 * Math.PI,
    t,
  };
}

export function gridCard(p, i) {
  const a = PHASE.grid[0] + i * PHASE.gridStagger;
  return easeOut(seg(p, a, a + (PHASE.grid[1] - PHASE.grid[0])));
}

export function gridScroll(p) {
  return easeInOut(seg(p, PHASE.gridScroll[0], PHASE.gridScroll[1]));
}

export const AUTO = { play: 10000, hold: 2400, rewind: 3400, rest: 1600 };
export function autoProgress(ms) {
  const cycle = AUTO.play + AUTO.hold + AUTO.rewind + AUTO.rest;
  const m = ((ms % cycle) + cycle) % cycle;
  if (m < AUTO.play) return easeSine(m / AUTO.play);
  if (m < AUTO.play + AUTO.hold) return 1;
  if (m < AUTO.play + AUTO.hold + AUTO.rewind)
    return 1 - easeSine((m - AUTO.play - AUTO.hold) / AUTO.rewind);
  return 0;
}

const CSS = [
  '.hrh-root{position:relative;width:100%;isolation:isolate}',
  '.hrh-root img{max-width:none;display:block}',
  ".hrh-stage{position:sticky;top:0;overflow:hidden;color:var(--hrh-fg);background:var(--hrh-bg);--hrh-g:clamp(16px,2.2vw,32px);font-family:'Inter Tight',ui-sans-serif,system-ui,sans-serif}",
  '.hrh-view{position:absolute;inset:0;perspective-origin:50% 50%}',
  '.hrh-stage>.hrh-view{height:var(--hrh-viewport)}',
  '.hrh-stage>.hrh-foot{bottom:var(--hrh-services-overflow,0px)}',
  '.hrh-services-anchor{position:absolute;top:var(--hrh-scroll-run);left:0;pointer-events:none}',
  '.hrh-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}',
  '.hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}',
  '.hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}',
  ".hrh-line{position:absolute;left:0;top:0;white-space:nowrap;font-family:Anton,Impact,'Arial Narrow',sans-serif;font-weight:400;line-height:1;letter-spacing:-0.005em;text-transform:uppercase;color:#002846}",
  '.hrh-line-sky .hrh-ch:last-child{color:#5eb2f2}',
  '.hrh-ch{display:inline-block}',
  '.hrh-port{position:absolute;left:0;top:0;overflow:visible;background:transparent}',
  '.hrh-root:not([data-ready=true]) .hrh-view,.hrh-root:not([data-ready=true]) .hrh-count,.hrh-root:not([data-ready=true]) .hrh-fade{visibility:hidden}',
  '.hrh-root[data-ready=true] .hrh-ch{animation:hrh-rise .7s cubic-bezier(.2,.75,.2,1) both}',
  '.hrh-root[data-ready=true] .hrh-port{animation:hrh-port .8s cubic-bezier(.2,.75,.2,1) .32s both}',
  '.hrh-port img{width:100%;height:100%;object-fit:contain;transform:scale(1.85)}',
  '.hrh-root[data-ready=true] .hrh-fade{animation:hrh-fade .7s ease-out .55s both}',
  '.hrh-nav{position:absolute;left:0;right:0;top:0;z-index:6;display:flex;align-items:center;justify-content:space-between;padding:var(--hrh-g);padding-top:calc(var(--hrh-g) * .7);padding-bottom:calc(var(--hrh-g) * .7);background:var(--hrh-bg);font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1}',
  '.hrh-nav a{color:inherit;text-decoration:none;transition:color .2s ease}',
  '.hrh-nav a:hover{color:#5eb2f2}',
  '.hrh-brand{display:inline-flex;align-items:center;gap:8px}',
  '.hrh-brand img{width:24px;height:24px;object-fit:contain}',
  '.hrh-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:.7em;white-space:nowrap}',
  '.hrh-links span{opacity:.55;color:#567790}',
  '.hrh-cta-pill{padding:9px 18px;border-radius:999px;background:#002846;color:#f8fbfe !important;font-weight:700}',
  '.hrh-cta-pill:hover{background:#5eb2f2;color:#002846 !important}',
  '.hrh-foot{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:var(--hrh-g)}',
  '.hrh-bio{margin:0;max-width:26em;font-size:clamp(14px,1.3vw,19px);font-weight:600;line-height:1.28;letter-spacing:-0.01em;color:#567790}',
  '.hrh-hint{font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;line-height:1;white-space:nowrap;color:#002846}',
  '.hrh-count{position:absolute;left:0;top:0;z-index:3;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;line-height:1;white-space:nowrap;color:#567790}',
  ".hrh-services-intro{position:absolute;z-index:6;opacity:0;pointer-events:none;color:var(--navy);font-family:'Inter',system-ui,sans-serif}",
  '.hrh-services-intro .section-title{max-width:760px;margin:0}',
  '.hrh-services-desc{max-width:36ch;margin:10px 0 0}',
  '@media (min-width:1000px){.hrh-services-intro{display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,30%);align-items:end;gap:32px}.hrh-services-desc{margin:0 0 2px;justify-self:end;border-left:2px solid #5eb2f2;padding-left:16px}}',
  '.hrh-grid{position:absolute;inset:0;z-index:5;pointer-events:none}',
  '.hrh-card{position:absolute;left:0;top:0;opacity:0}',
  '@media (max-width:719px){.hrh-services-desc{margin-top:7px}.hrh-grid .rmc-ghost-a{padding:12px}.hrh-grid .rmc-ghost-a .rmc-head{display:block}.hrh-grid .rmc-ghost-a .rmc-t,.hrh-grid .rmc-live .rmc-t{font-size:15px !important}.hrh-grid .rmc-ghost-a .rmc-a,.hrh-grid .rmc-live .rmc-a{font-size:10px}.hrh-grid .rmc-ghost-a .rmc-gbtn,.hrh-grid .rmc-btn,.hrh-grid .rmc-btnshadow{display:none}.hrh-grid .rmc-card{border-radius:14px}}',
  '.hrh-card-img{position:relative;overflow:hidden;background:#ffffff;border-radius:10px;border:1px solid rgba(0,40,70,0.12);box-shadow:0 10px 28px rgba(0,40,70,0.08)}',
  '.hrh-card-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}',
  '.hrh-cap{display:flex;justify-content:space-between;padding-top:10px;font-size:12px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;line-height:1;color:#002846}',
  '@keyframes hrh-rise{from{transform:translateY(60%);filter:blur(12px);opacity:0}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}',
  '@keyframes hrh-port{from{clip-path:inset(0 0 100% 0);filter:blur(8px)}to{clip-path:inset(0 0 0 0);filter:blur(0)}}',
  '@keyframes hrh-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
  '@media (max-width:719px){.hrh-links{display:none}.hrh-foot{flex-direction:column;align-items:flex-start;gap:12px}.hrh-bio{max-width:100%;font-size:14px}}',
  '@media (prefers-reduced-motion:reduce){.hrh-root[data-ready=true] .hrh-ch,.hrh-root[data-ready=true] .hrh-port,.hrh-root[data-ready=true] .hrh-fade{animation:none}}',
].join('\n');

const px = (v) => v.toFixed(2) + 'px';

function prefersReduced() {
  return (
    typeof window !== 'undefined' &&
    !!window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function HelixRibbonHero({
  height = '100svh',
  screens = 5,
  greeting = 'Grow Your',
  name = 'Brand.',
  portrait = '/LOGO/logo-09.webp',
  portraitAlt = 'Growvity Logo',
  projects = DEFAULT_PROJECTS,
  brand = 'growvity',
  links = DEFAULT_LINKS,
  cta = { label: "Let's Talk", href: '#contact' },
  count = '( 12 case studies )',
  bio = 'A modern digital agency helping brands grow through SEO, custom website building, and smart digital solutions.',
  scrollHint = 'Scroll to explore',
  servicesEyebrow = 'What We Do',
  servicesTitle = 'Websites, SEO & digital systems built to convert.',
  servicesDescription = 'Every project starts with one question: what should this website get people to do? Then we build it to do exactly that.',
  background = '#002846',
  foreground = '#f8fbfe',
  autoPlay = false,
  showNav = true,
  fontHref = FONT_HREF,
  className,
}) {
  const rootRef = React.useRef(null);
  const stageRef = React.useRef(null);
  const viewRef = React.useRef(null);
  const darkViewRef = React.useRef(null);
  const groupRef = React.useRef(null);
  const screwRef = React.useRef(null);
  const l1Ref = React.useRef(null);
  const l2Ref = React.useRef(null);
  const darkL1Ref = React.useRef(null);
  const darkL2Ref = React.useRef(null);
  const portRef = React.useRef(null);
  const countRef = React.useRef(null);
  const footRef = React.useRef(null);
  const gridRef = React.useRef(null);
  const servicesIntroRef = React.useRef(null);

  const ribbon = projects.slice(0, 12).reverse();
  const tiles = projects.slice(0, 6);
  const [ready, setReady] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    setReduced(prefersReduced());
    let live = true;
    const go = () => live && setReady(true);
    const fonts = typeof document !== 'undefined' ? document.fonts : undefined;
    const t = window.setTimeout(go, 2500);
    if (fonts) {
      Promise.all([
        fonts.load('400 100px Anton'),
        fonts.load("700 13px 'Inter Tight'"),
      ])
        .catch(() => undefined)
        .then(go);
    } else go();
    return () => {
      live = false;
      window.clearTimeout(t);
    };
  }, []);

  React.useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const view = viewRef.current;
    const darkView = darkViewRef.current;
    const group = groupRef.current;
    const screw = screwRef.current;
    const l1 = l1Ref.current;
    const l2 = l2Ref.current;
    const darkL1 = darkL1Ref.current;
    const darkL2 = darkL2Ref.current;
    const port = portRef.current;
    const countEl = countRef.current;
    const foot = footRef.current;
    const grid = gridRef.current;
    const servicesIntro = servicesIntroRef.current;
    if (
      !ready ||
      !root ||
      !stage ||
      !view ||
      !darkView ||
      !group ||
      !screw ||
      !l1 ||
      !l2 ||
      !darkL1 ||
      !darkL2 ||
      !port ||
      !countEl ||
      !foot ||
      !grid ||
      !servicesIntro
    )
      return;

    const slices = Array.from(screw.children);
    const cards = Array.from(grid.children);
    const n = ribbon.length;
    const S = HELIX.slices;

    const L = {
      W: 0,
      H: 0,
      R: 0,
      cw: 0,
      ch: 0,
      pitch: 0,
      dTheta: 0,
      persp: 0,
      zHead: 0,
      l1x: 0,
      l2x: 0,
      cols: 3,
      slot: [],
      tw: 0,
      th: 0,
      gridH: 0,
      top: 0,
      g: 0,
    };

    const layout = () => {
      const W = stage.clientWidth;
      const H = view.clientHeight;
      if (!W || !H) return;
      L.W = W;
      L.H = H;
      const mobile = W < 720;
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 20;
      L.g = g;

      const U = Math.max(Math.min(W, H * 1.6), H * 0.62);
      L.cw = U * (mobile ? 0.42 : 0.4);
      L.ch = L.cw / 1.5;
      L.dTheta = (Math.PI * 2) / HELIX.perTurn;
      L.R = L.cw / L.dTheta;
      L.pitch = L.ch * HELIX.pitch;
      L.persp = U * 1.05;
      view.style.perspective = px(L.persp);
      darkView.style.perspective = px(L.persp);
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2);
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2);
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI;

      for (let k = 0; k < slices.length; k++) {
        const back = k % 2;
        const i = Math.floor(k / (2 * S));
        const j = Math.floor(k / 2) % S;
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S);
        const y = -(L.pitch * a) / (Math.PI * 2);
        const el = slices[k];
        el.style.width = px(sw + 2);
        el.style.height = px(L.ch);
        el.style.backgroundSize = px(sw * S) + ' ' + px(L.ch);
        el.style.backgroundPosition =
          px(1 - (back ? S - 1 - j : j) * sw) + ' 0px';
        el.style.transform =
          'rotateY(' +
          ((a * 180) / Math.PI).toFixed(3) +
          'deg) translate3d(' +
          px(-sw / 2 - 1) +
          ',' +
          px(y - L.ch / 2 + dy / 2) +
          ',' +
          px(L.R) +
          ') skewY(' +
          (-skew).toFixed(3) +
          'deg)' +
          (back
            ? ' translateX(' + px(sw + 2) + ') rotateY(180deg)'
            : '');
      }

      L.zHead = -L.R * 0.45;
      const s = L.persp / (L.persp - L.zHead);
      l1.style.fontSize = '100px';
      l2.style.fontSize = '100px';
      const w1 = l1.offsetWidth;
      const w2 = l2.offsetWidth;
      const cap = 0.86;
      const base = 0.925;
      const lead1 = l1.querySelector('[data-lead]');
      const o2 = lead1 ? lead1.offsetWidth / 100 : 0.5;
      const indent = o2 * 0.52;
      const pw = cap;
      const gap = 0.02;
      const lg = cap * 0.1;
      const bw = Math.max(w1 / 100, indent + pw + gap + w2 / 100);
      const bh = cap * 2 + lg;
      const f = Math.min(
        ((mobile ? 0.88 : 0.66) * W) / bw,
        ((mobile ? 0.36 : 0.43) * H) / bh
      );
      const capH = cap * f;
      const left = -(bw * f) / 2;
      const topY = -H * (mobile ? 0.06 : 0.04) - (bh * f) / 2;
      const line2Y = topY + capH + lg * f;

      const place = (el, x, capTop) => {
        el.style.fontSize = px(f / s);
        el.dataset.x = String(x / s);
        el.dataset.y = String((capTop - base * f + capH) / s);
      };
      const l1X = left;
      const portX = left + indent * f;
      const l2X = portX + (pw + gap) * f;

      place(l1, l1X, topY);
      place(l2, l2X, line2Y);
      place(darkL1, l1X, topY);
      place(darkL2, l2X, line2Y);
      darkL1.style.transform =
        'translate3d(' + darkL1.dataset.x + 'px,' + darkL1.dataset.y + 'px,' + px(L.zHead) + ')';
      darkL2.style.transform =
        'translate3d(' + darkL2.dataset.x + 'px,' + darkL2.dataset.y + 'px,' + px(L.zHead) + ')';
      L.l1x = l1X;
      L.l2x = l2X;
      port.style.width = px((pw * f) / s);
      port.style.height = px(capH / s);
      port.dataset.x = String(portX / s);
      port.dataset.y = String(line2Y / s);

      const ch = countEl.offsetHeight;
      const baseline2 = topY + capH * 2 + lg * f;
      countEl.style.transform = '';
      if (mobile) {
        countEl.style.left = px(W / 2 + left);
        countEl.style.top = px(H / 2 + baseline2 + 20);
      } else {
        countEl.style.left = px(W / 2 + left);
        countEl.style.top = px(H / 2 + baseline2 - ch);
      }

      const cols = mobile ? 2 : 3;
      const gx = mobile ? 12 : Math.round(g * 0.9);
      const gy = mobile ? 22 : Math.round(g * 1.2);
      const navEl = stage.querySelector('.hrh-nav');
      const navH = navEl ? navEl.offsetHeight : 64;
      const introTop = Math.max(navH + (mobile ? 10 : 14), mobile ? 76 : 88);
      servicesIntro.style.left = px(g);
      servicesIntro.style.top = px(introTop);
      servicesIntro.style.width = px(W - 2 * g);
      const introH = servicesIntro.offsetHeight;
      const introGap = mobile ? 20 : 28;
      const gridTop = introTop + introH + introGap;
      L.cols = cols;
      const rows = Math.ceil(tiles.length / cols);
      L.tw = (W - 2 * g - (cols - 1) * gx) / cols;
      L.th = L.tw / 1.5;
      L.gridH = rows * L.th + Math.max(0, rows - 1) * gy;
      L.top = gridTop;
      // Let the lower row scroll into view after the sticky reveal ends.
      root.style.setProperty('--hrh-services-overflow', px(Math.max(0, gridTop + L.gridH + g - H)));
      L.slot = tiles.map((_, i) => ({
        x: g + (i % cols) * (L.tw + gx),
        y: Math.floor(i / cols) * (L.th + gy),
      }));
      cards.forEach((c) => {
        c.style.width = px(L.tw);
        c.style.height = px(L.th);
      });
      draw(true);
      drawnProgress = cur;
    };

    let cur = 0;
    let goal = 0;
    let drawnProgress = NaN;
    const shade = new Float32Array(slices.length).fill(-1);

    const draw = (force) => {
      const p = cur;
      const { W, H } = L;
      if (!W) return;
      const calm = reduced;

      const hd = headline(p);
      const out = calm ? 1 - seg(p, PHASE.calmOut[0], PHASE.calmOut[1]) : 1;
      const shift = W * 0.95;
      const z = L.zHead;
      const s = L.persp / (L.persp - z);
      const setHead = (el, dx) => {
        const x = Number(el.dataset.x) + dx / s;
        const y = Number(el.dataset.y);
        el.style.transform =
          'translate3d(' + px(x) + ',' + px(y) + ',' + px(z) + ')';
        el.style.opacity = calm ? String(out) : hd.gone ? '0' : '1';
      };
      setHead(l1, calm ? 0 : hd.l1 * shift);
      setHead(port, calm ? 0 : hd.l2 * shift);
      setHead(l2, calm ? 0 : hd.l2 * shift);

      const bioT = calm ? 1 - out : seg(p, PHASE.bio[0], PHASE.bio[1]);
      foot.style.opacity = String(1 - bioT);
      foot.style.transform = 'translateY(' + px(bioT * 40) + ')';
      const cT = calm ? 1 - out : seg(p, PHASE.split[0], PHASE.split[0] + 0.08);
      countEl.style.opacity = String(1 - cT);
      countEl.style.transform = 'translateX(' + px(-cT * 30) + ')';

      const hx = helix(p);
      if (calm || hx.t <= 0 || hx.t >= 1) {
        group.style.visibility = 'hidden';
      } else {
        group.style.visibility = 'visible';
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2);
        const reach = H / 2 + span / 2 + L.ch * 1.6;
        const rise = reach - hx.rise * 2 * reach;
        const phi = hx.spin;
        const screwY = -(L.pitch * phi) / (Math.PI * 2);
        const centre = -(span / 2) + screwY;
        group.style.transform =
          'translate3d(' +
          px(W < 720 ? 0 : -W * 0.04) +
          ',' +
          px(rise - centre) +
          ',' +
          px(-L.R) +
          ') rotateZ(' +
          HELIX.tiltZ +
          'deg) rotateX(' +
          HELIX.tiltX +
          'deg)';
        screw.style.transform =
          'rotateY(' +
          ((phi * 180) / Math.PI).toFixed(3) +
          'deg) translateY(' +
          px(screwY) +
          ')';
        for (let k = 0; k < slices.length; k++) {
          const i = Math.floor(k / (2 * S));
          const j = Math.floor(k / 2) % S;
          const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi;
          const c = k % 2 ? -Math.cos(a) : Math.cos(a);
          if (c < -0.05) continue;
          const b = 0.66 + 0.34 * Math.max(0, c);
          if (force || Math.abs(b - shade[k]) > 0.015) {
            shade[k] = b;
            slices[k].style.filter = 'brightness(' + b.toFixed(3) + ')';
          }
        }
      }

      const scrollY = gridScroll(p);
      const introT = calm
        ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1])
        : easeOut(seg(p, PHASE.grid[1], PHASE.grid[1] + 0.09));
      servicesIntro.style.opacity = String(introT);
      servicesIntro.style.transform = calm ? '' : 'translateY(' + px((1 - introT) * -12) + ')';
      const landY = Math.max(L.top, W < 720 ? H * 0.28 : H * 0.4);
      const baseY = landY + (L.top - landY) * scrollY;
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
        const slot = L.slot[i];
        const t = calm
          ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1])
          : gridCard(p, i);
        if (t <= 0) {
          el.style.opacity = '0';
          continue;
        }
        const cap = el.lastElementChild;
        if (calm) {
          el.style.opacity = String(t);
          el.style.transform =
            'translate(' + px(slot.x) + ',' + px(baseY + slot.y) + ')';
          cap.style.opacity = '1';
          continue;
        }
        const k = 1 - t;
        const grow = 1 + 0.4 * k;
        const w = L.tw * grow;
        const h = L.th * grow;
        const row = Math.floor(i / L.cols);
        const col = i % L.cols;
        const sx = slot.x - (w - L.tw) / 2;
        const sy = baseY + slot.y;
        let fromX = sx;
        let fromY = sy;
        if (row > 0) fromY = H + h * 0.1;
        else if (col === 0) fromX = -w * 1.05;
        else if (col === L.cols - 1) fromX = W + w * 0.05;
        else fromY = -h * 1.05;
        const x = sx + (fromX - sx) * k;
        const y = sy + (fromY - sy) * k;
        el.style.opacity = String(Math.min(1, t * 3));
        el.style.transform =
          'translate3d(' +
          px(x) +
          ',' +
          px(y) +
          ',0) scale(' + grow.toFixed(4) + ') perspective(' +
          px(L.persp) +
          ') rotateX(' +
          (k * 16).toFixed(2) +
          'deg)';
        cap.style.opacity = String(seg(t, 0.8, 1));
      }
    };

    const target = () => {
      const r = root.getBoundingClientRect();
      const run = r.height - stage.offsetHeight;
      return run > 0 ? clamp01(-r.top / run) : 0;
    };

    let auto = autoPlay && !reduced && target() < 0.002;
    let autoT0 = -1;
    const INTRO = 1400;
    const stop = () => {
      if (!auto) return;
      auto = false;
      goal = target();
    };
    let raf = 0;
    let last = performance.now();
    const start = last;

    const tick = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (auto) {
        if (now - start > INTRO) {
          if (autoT0 < 0) autoT0 = now;
          goal = autoProgress(now - autoT0);
        } else goal = 0;
      } else goal = target();

      if (reduced) cur = goal;
      else {
        const k = 1 - Math.exp(-dt / (auto ? 40 : 110));
        cur += (goal - cur) * k;
        if (Math.abs(goal - cur) < 0.00005) cur = goal;
      }
      if (cur !== drawnProgress) {
        draw();
        drawnProgress = cur;
      }
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    let visible = true;
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(root);

    const onUser = () => stop();
    const onScroll = () => {
      if (auto && Math.abs(target() - 0) > 0.002) stop();
    };
    window.addEventListener('wheel', onUser, { passive: true });
    window.addEventListener('touchstart', onUser, { passive: true });
    window.addEventListener('keydown', onUser);
    window.addEventListener('scroll', onScroll, { passive: true });

    const ro = new ResizeObserver(() => layout());
    ro.observe(view);
    ro.observe(servicesIntro);
    layout();
    cur = auto ? 0 : target();
    draw(true);
    root.setAttribute('data-ready', 'true');
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('wheel', onUser);
      window.removeEventListener('touchstart', onUser);
      window.removeEventListener('keydown', onUser);
      window.removeEventListener('scroll', onScroll);
    };
  }, [
    ready,
    reduced,
    autoPlay,
    greeting,
    name,
    ribbon.length,
    tiles.length,
    servicesEyebrow,
    servicesTitle,
    servicesDescription,
  ]);

  const letters = (text, delay0) =>
    Array.from(text).map((c, i) => (
      <span
        key={i}
        className="hrh-ch"
        style={{ animationDelay: delay0 + i * 0.045 + 's' }}
      >
        {c === ' ' ? (
          <span style={{ display: 'inline-block', width: '0.12em' }} />
        ) : (
          c
        )}
      </span>
    ));

  // Pendulum wipe state & refs (integrated into existing hero)
  const wipeFaceRef = React.useRef(null);
  const wipeRopeRef = React.useRef(null);
  const wipeRopeShRef = React.useRef(null);
  const wipeBoxRef = React.useRef(null);
  const wipeCharmRef = React.useRef(null);

  const LIGHT_HEADLINES = React.useMemo(
    () => [
      ['Low', 'Traffic?', "Great products fail when nobody can find them. Most websites lose 90% of potential buyers before the first click."],
      ['Slow', 'Website?', "Every extra second of load time costs you conversions. Outdated templates quietly drain your ad spend."],
      ['No', 'Leads?', "Pretty pages without strategy don't pay the bills. Your brand deserves a digital engine that actually sells."],
    ],
    []
  );
  const DARK_HEADLINES = React.useMemo(
    () => [
      ['Rank #1 On', 'Google.', "Technical SEO & semantic content strategy that puts your brand at the top of search results."],
      ['Built To', 'Convert.', "Custom-coded, 99+ Lighthouse websites engineered for sub-second speed and measurable ROI."],
      ['Scale With', 'Growvity.', "AI-assisted workflows, CRM sync, and conversion funnels built to turn visitors into loyal clients."],
    ],
    []
  );
  const [wipeIdx, setWipeIdx] = React.useState({ light: 0, dark: 0 });
  const [activeService, setActiveService] = React.useState(null);

  const SERVICE_DETAILS = React.useMemo(
    () => [
      {
        title: 'Website Design & Development',
        desc: 'High-impact digital flagships built to convert and scale.',
        fullDesc:
          'Custom-engineered marketing sites, interactive web applications, and brand flagships crafted for speed, accessibility, and conversion.',
        deliverables: [
          'Custom React & Next.js architecture',
          'Responsive mobile-first UI engineering',
          '99+ Lighthouse performance optimization',
          'CMS & headless backend integration',
          'Interactive motion & micro-interactions',
        ],
        ctaText: 'Start your website',
        image: '/services/card-01.webp',
      },
      {
        title: 'E-commerce & Shopify',
        desc: 'Frictionless storefronts where aesthetic meets commerce.',
        fullDesc:
          'Shopify stores, product pages, storefront customization, shopping experiences, and conversion-focused design.',
        deliverables: [
          'Bespoke Shopify theme development',
          'High-converting checkout & cart flows',
          'Custom product builder experiences',
          'Shopify App & ERP integrations',
          'Performance & mobile speed optimization',
        ],
        ctaText: 'Build your store',
        image: '/services/card-02.webp',
      },
      {
        title: 'Mobile Applications',
        desc: 'Intuitive native & cross-platform apps that empower teams.',
        fullDesc:
          'End-to-end iOS and Android applications designed for seamless daily use, offline resilience, and fast iteration.',
        deliverables: [
          'iOS & Android cross-platform builds',
          'Native-feel gesture & animation systems',
          'Secure auth, push & API synchronization',
          'App Store & Play Store launch support',
          'Analytics & crash-reporting setup',
        ],
        ctaText: 'Launch your app',
        image: '/services/card-03.webp',
      },
      {
        title: 'Digital Marketing & Advertising',
        desc: 'Predictable user acquisition fueled by creative precision.',
        fullDesc:
          'Data-backed paid search, social campaigns, and conversion funnels engineered for measurable ROI and lower acquisition costs.',
        deliverables: [
          'Google & Meta paid acquisition campaigns',
          'High-converting landing page funnels',
          'Ad creative testing & copywriting',
          'Attribution & GA4 conversion tracking',
          'Weekly ROI & CPA optimization',
        ],
        ctaText: 'Scale your ads',
        image: '/services/card-04.webp',
      },
      {
        title: 'SEO, GEO & Search Visibility',
        desc: 'Rank in traditional search and the new era of generative AI answers.',
        fullDesc:
          'Technical audits, semantic content strategy, and Generative Engine Optimization (GEO) that put your brand at the top of search and AI results.',
        deliverables: [
          'Full technical SEO & schema markup',
          'GEO optimization for AI search engines',
          'High-intent keyword & content clusters',
          'Core Web Vitals & crawl-budget fixes',
          'Authority backlink & local SEO strategy',
        ],
        ctaText: 'Boost your rankings',
        image: '/services/card-05.webp',
      },
      {
        title: 'AI Agents & Automation',
        desc: 'Autonomous agents that eliminate manual friction from your business.',
        fullDesc:
          'Custom AI assistants, CRM pipelines, and automated workflows tailored to qualify leads, support customers, and scale operations.',
        deliverables: [
          'Custom AI chat & lead-qualification agents',
          'CRM, Slack & email workflow automation',
          'Internal knowledge-base RAG systems',
          'API & webhook orchestration pipelines',
          'Human-in-the-loop monitoring & guardrails',
        ],
        ctaText: 'Automate your workflow',
        image: '/services/card-06.webp',
      },
    ],
    []
  );

  const wipeLive = React.useRef({
    s: { a1: -0.45, w1: 0, a2: -0.45, w2: 0 },
    drag: null,
    lastUser: -1e9,
    t0: 0,
    hover: null,
    idx: { light: 0, dark: 0 },
    armed: { light: false, dark: false },
  });

  const wipeGeo = React.useCallback((w, h) => {
    const base = Math.max(0.72 * h, Math.min(1.9 * h, 1.25 * w));
    const px = w / 2;
    const py = Math.min(0.66 * h - base, -(w / 2) / Math.tan(0.72));
    const L = 0.66 * h - py;
    const charmSize = Math.max(48, Math.min(88, h * 0.09, w * 0.15));
    return { L, p: [px, py], charm: charmSize };
  }, []);

  React.useEffect(() => {
    const view = viewRef.current;
    if (!view || reduced) return;
    const st = wipeLive.current;
    let raf = 0;
    let last = performance.now();
    st.t0 = last;
    let acc = 0;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const isScrolled = window.scrollY > 20;
      const wf = wipeFaceRef.current;
      const box = wipeBoxRef.current;
      const ropeSvg = wipeRopeRef.current?.parentElement;
      const wipeHeader = document.getElementById('wipe-header-overlay');
      const dtw = Math.min(0.05, (now - last) / 1000) * 0.55;
      last = now;
      const w = view.clientWidth;
      const h = view.clientHeight;
      if (!w || !h) return;
      const { L, p, charm: cs } = wipeGeo(w, h);
      const s = st.s;

      if (isScrolled) {
        // Smoothly sweep the wipe off to the right instead of snapping away
        if (s.a1 < 0.78) {
          s.a1 += (0.85 - s.a1) * Math.min(1, (dtw / 0.55) * 9);
          s.a2 += (s.a1 - s.a2) * 0.25;
          s.w1 = 0;
          s.w2 = 0;
        } else {
          if (wf && wf.style.visibility !== 'hidden') {
            wf.style.visibility = 'hidden';
            if (box) box.style.visibility = 'hidden';
            if (ropeSvg) ropeSvg.style.visibility = 'hidden';
            if (wipeHeader) wipeHeader.style.visibility = 'hidden';
          }
          return;
        }
      } else {
        if (wf && wf.style.visibility === 'hidden') {
          wf.style.visibility = 'visible';
          if (box) box.style.visibility = 'visible';
          if (ropeSvg) ropeSvg.style.visibility = 'visible';
          if (wipeHeader) wipeHeader.style.visibility = 'visible';
        }
        const t = (now - st.t0) / 1000;
        const idle = now - st.lastUser > 3200 && !st.drag;
        let torque = 0;
        if (!st.drag && idle && t > 1.2) {
          torque = pumpTorque(s, 0.58);
        }
        acc += dtw;
        let steps = 0;
        while (acc >= SWING.dt && steps < 40) {
          stepSwing(s, torque, st.drag ? st.drag.to : null);
          acc -= SWING.dt;
          steps++;
        }
        if (steps >= 40) acc = 0;
      }

      const a = s.a1;
      const zone = spanOf(p, w * 0.2, h * 0.3, w * 0.8, h * 0.65);
      const hid = hiddenSide(a, zone);
      let idxChanged = false;
      if (hid === 'L') {
        if (st.armed.light) {
          st.idx = { light: (st.idx.light + 1) % LIGHT_HEADLINES.length, dark: st.idx.dark };
          st.armed.light = false;
          idxChanged = true;
        }
      } else st.armed.light = true;
      if (hid === 'R') {
        if (st.armed.dark) {
          st.idx = { light: st.idx.light, dark: (st.idx.dark + 1) % DARK_HEADLINES.length };
          st.armed.dark = false;
          idxChanged = true;
        }
      } else st.armed.dark = true;
      if (idxChanged) setWipeIdx({ ...st.idx });

      // Copy swaps only while hidden behind the wipe

      const rx = p[0] + L * Math.sin(a);
      const ry = p[1] + L * Math.cos(a);
      const poly = rightOfLine(p, a, w, h);
      const polyStr = poly.length
        ? 'polygon(' + poly.map((q) => q[0].toFixed(2) + 'px ' + q[1].toFixed(2) + 'px').join(',') + ')'
        : 'polygon(0 0,0 0,0 0)';
      if (wf) {
        wf.style.clipPath = polyStr;
      }
      if (wipeHeader) {
        wipeHeader.style.clipPath = polyStr;
        wipeHeader.style.WebkitClipPath = polyStr;
      }
      const rope = wipeRopeRef.current;
      const ropeSh = wipeRopeShRef.current;
      if (rope && ropeSh) {
        for (const [ln, dx, dy] of [
          [rope, 0, 0],
          [ropeSh, 6, 10],
        ]) {
          ln.setAttribute('x1', (p[0] + dx).toFixed(2));
          ln.setAttribute('y1', (p[1] + dy).toFixed(2));
          ln.setAttribute('x2', (rx + dx).toFixed(2));
          ln.setAttribute('y2', (ry + dy).toFixed(2));
        }
      }
      const ch = wipeCharmRef.current;
      if (box && ch) {
        box.style.transform =
          'translate(' + (rx - cs / 2).toFixed(2) + 'px,' + (ry - cs * 0.012).toFixed(2) + 'px)';
        ch.style.transform = 'rotate(' + (-s.a2).toFixed(5) + 'rad)';
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
    };
  }, [reduced, wipeGeo, LIGHT_HEADLINES.length, DARK_HEADLINES.length]);

  const onWipeCharmDown = (e) => {
    const view = viewRef.current;
    if (!view) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const r = view.getBoundingClientRect();
    const { p } = wipeGeo(r.width, r.height);
    const a = angleFrom(p, [e.clientX - r.left, e.clientY - r.top]);
    wipeLive.current.drag = { id: e.pointerId, to: a, hist: [[performance.now(), a]], moved: 0, x0: e.clientX, y0: e.clientY };
    wipeLive.current.lastUser = performance.now();
  };
  const onWipeCharmMove = (e) => {
    const d = wipeLive.current.drag;
    const view = viewRef.current;
    if (!d || d.id !== e.pointerId || !view) return;
    const r = view.getBoundingClientRect();
    const { p } = wipeGeo(r.width, r.height);
    const a = Math.max(-1.2, Math.min(1.2, angleFrom(p, [e.clientX - r.left, e.clientY - r.top])));
    d.to = a;
    d.moved = Math.max(d.moved, Math.hypot(e.clientX - d.x0, e.clientY - d.y0));
    const now = performance.now();
    d.hist.push([now, a]);
    while (d.hist.length > 2 && now - d.hist[0][0] > 90) d.hist.shift();
    wipeLive.current.lastUser = now;
  };
  const onWipeCharmUp = (e) => {
    const st = wipeLive.current;
    const d = st.drag;
    if (!d || d.id !== e.pointerId) return;
    st.drag = null;
    st.lastUser = performance.now();
    if (d.moved < 6) {
      st.s.w1 += (st.s.w1 !== 0 ? Math.sign(st.s.w1) : -Math.sign(st.s.a1 || 1)) * 0.75;
      return;
    }
    const h0 = d.hist[0];
    const h1 = d.hist[d.hist.length - 1];
    const dt = (h1[0] - h0[0]) / 1000;
    if (dt > 0.008) st.s.w1 = Math.max(-3.2, Math.min(3.2, (h1[1] - h0[1]) / dt));
  };

  return (
    <section
      ref={rootRef}
      className={'hrh-root' + (className ? ' ' + className : '')}
      style={{
        height: 'calc(var(--hrh-scroll-run) + var(--hrh-viewport) + var(--hrh-services-overflow, 0px))',
        '--hrh-viewport': height,
        '--hrh-scroll-run': `calc(${height} * ${screens})`,
        '--hrh-bg': background,
        '--hrh-fg': foreground,
      }}
      aria-label={greeting + ' ' + name}
    >
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <style>{CSS + `
        .di-header.is-island .di-inner {
          background: rgba(0, 40, 70, 0.45) !important;
          backdrop-filter: blur(14px) !important;
          -webkit-backdrop-filter: blur(14px) !important;
          border: 1px solid rgba(255, 255, 255, 0.16) !important;
        }
      `}</style>
      <span id="services" className="hrh-services-anchor" aria-hidden="true" />
      <div ref={stageRef} className="hrh-stage" style={{
        height: 'calc(var(--hrh-viewport) + var(--hrh-services-overflow, 0px))',
        width: '100%',
      }}>
        <BackgroundBoxes stageRef={stageRef} />
        <div ref={viewRef} className="hrh-view" style={{ zIndex: 2 }}>
          <div
            ref={wipeFaceRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 3,
              pointerEvents: 'none',
              background: '#002846',
              color: '#f8fbfe',
            }}
          >
            <div ref={darkViewRef} className="hrh-view">
              <div className="hrh-scene">
                <div ref={darkL1Ref} className="hrh-line" style={{ color: '#5eb2f2' }}>
                  {DARK_HEADLINES[wipeIdx.dark][0]}
                </div>
                <div ref={darkL2Ref} className="hrh-line" style={{ color: '#f8fbfe' }}>
                  {DARK_HEADLINES[wipeIdx.dark][1]}
                </div>
              </div>
            </div>
            <div className="hrh-foot" style={{ pointerEvents: 'none' }}>
              <p className="hrh-bio" style={{ color: '#f8fbfe' }}>
                {bio}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', pointerEvents: 'auto' }}>
                <span className="hrh-hint" style={{ color: '#f8fbfe', pointerEvents: 'none' }}>
                  {scrollHint}
                </span>
                <button
                  type="button"
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '9999px',
                    border: '1px solid rgba(186, 221, 239, 0.35)',
                    background: 'rgba(0, 40, 70, 0.72)',
                    color: '#f8fbfe',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.03em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                  }}
                >
                  Skip ↓
                </button>
              </div>
            </div>
          </div>
          <svg
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 4, pointerEvents: 'none', overflow: 'visible' }}
          >
            <line ref={wipeRopeShRef} stroke="rgba(0,0,0,0.16)" strokeWidth={3} strokeLinecap="round" />
            <line ref={wipeRopeRef} stroke="#5eb2f2" strokeWidth={2} strokeLinecap="round" />
          </svg>
          <div
            ref={wipeBoxRef}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              zIndex: 5,
              width: 72,
              height: 88,
              filter: 'drop-shadow(6px 10px 8px rgba(0,40,70,0.28))',
            }}
          >
            <button
              ref={wipeCharmRef}
              type="button"
              aria-label="Swing the charm to wipe the hero"
              onPointerDown={onWipeCharmDown}
              onPointerMove={onWipeCharmMove}
              onPointerUp={onWipeCharmUp}
              onPointerCancel={onWipeCharmUp}
              style={{
                width: 72,
                height: 88,
                padding: 0,
                border: 0,
                background: 'transparent',
                cursor: 'grab',
                touchAction: 'none',
                transformOrigin: '50% 1%',
              }}
            >
              <svg
                viewBox="0 0 240 292"
                width={72}
                height={88}
                aria-hidden="true"
                style={{ width: '100%', height: '100%', display: 'block', pointerEvents: 'none' }}
              >
                <defs>
                  <linearGradient id="gw-ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="50%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#475569" />
                  </linearGradient>
                  <linearGradient id="gw-badge" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f8fbfe" />
                    <stop offset="55%" stopColor="#dbeafe" />
                    <stop offset="100%" stopColor="#93c5fd" />
                  </linearGradient>
                </defs>
                {/* Top metallic ring */}
                <circle cx="120" cy="26" r="18" fill="none" stroke="url(#gw-ring)" strokeWidth="8" />
                {/* Rounded square charm */}
                <rect x="20" y="52" width="200" height="220" rx="52" fill="url(#gw-badge)" stroke="#ffffff" strokeWidth="4" />
                {/* Growth trend arrow + spark */}
                <path
                  d="M68 192 L106 154 L134 176 L174 124"
                  fill="none"
                  stroke="#002846"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M144 124 H174 V154"
                  fill="none"
                  stroke="#002846"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="174" cy="124" r="7" fill="#5eb2f2" />
              </svg>
            </button>
          </div>
          <div className="hrh-scene">
            <h1
              ref={l1Ref}
              className="hrh-line"
              style={{ margin: 0 }}
              aria-label={LIGHT_HEADLINES[wipeIdx.light].join(' ')}
            >
              {LIGHT_HEADLINES[wipeIdx.light][0]}
            </h1>
            <div ref={portRef} className="hrh-port" style={{ display: 'none' }} aria-hidden="true" />
            <div ref={l2Ref} className="hrh-line hrh-line-sky" aria-hidden="true">
              {LIGHT_HEADLINES[wipeIdx.light][1]}
            </div>
            <div
              ref={groupRef}
              className="hrh-group"
              aria-hidden="true"
              style={{ visibility: 'hidden' }}
            >
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((pr, i) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                    <div
                      key={i + '-' + j}
                      className="hrh-slice"
                      style={{
                        backgroundImage: 'url(' + JSON.stringify(pr.src) + ')',
                      }}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={countRef} className="hrh-count" style={{ display: 'none' }} aria-hidden="true">
          <span className="hrh-fade" style={{ display: 'block' }}>
            {count}
          </span>
        </div>

        <div ref={servicesIntroRef} className="hrh-services-intro">
          <div>
            <span className="section-eyebrow">{servicesEyebrow}</span>
            <h2 className="section-title">{servicesTitle}</h2>
          </div>
          <p className="section-desc hrh-services-desc">{servicesDescription}</p>
        </div>

        <div ref={gridRef} className="hrh-grid">
          {tiles.map((pr, i) => {
            const detail = SERVICE_DETAILS[i % SERVICE_DETAILS.length];
            return (
              <div
                key={i}
                className="hrh-card"
                style={{ pointerEvents: 'auto', cursor: 'pointer' }}
                onClick={() => setActiveService({ ...detail, index: i + 1 })}
              >
                <ReadingMorphCard
                  title={detail.title}
                  author={`0${i + 1} / 0${tiles.length} — Growvity`}
                  synopsis={detail.desc}
                  resumeLabel="View Service"
                  onResume={() => setActiveService({ ...detail, index: i + 1 })}
                  scenes={[{ src: detail.image, alt: detail.title }]}
                  stats={[]}
                  width="100%"
                  height="100%"
                  fontHref={null}
                />
              </div>
            );
          })}
        </div>

        {activeService && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeService.title}
            onClick={() => setActiveService(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(0, 26, 46, 0.65)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(640px, 100%)',
                background: '#f8fbfe',
                color: '#002846',
                borderRadius: '24px',
                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                boxShadow: '0 28px 70px rgba(0, 26, 46, 0.35)',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.25rem' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#567790' }}>
                    0{activeService.index}
                  </span>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 'var(--type-subheading)', lineHeight: 'var(--leading-subheading)', color: '#002846' }}>
                      {activeService.title}
                    </h3>
                    <p className="section-desc" style={{ margin: '0.35rem 0 0' }}>
                      {activeService.desc}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close details"
                  onClick={() => setActiveService(null)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    border: 'none',
                    background: 'transparent',
                    color: '#002846',
                    cursor: 'pointer',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    padding: 0,
                  }}
                >
                  <span>CLOSE</span>
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '9999px',
                      border: '1px solid rgba(0, 40, 70, 0.14)',
                      background: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '16px',
                    }}
                  >
                    &times;
                  </span>
                </button>
              </div>

              <p className="section-desc" style={{ margin: '0 0 1.5rem', color: '#002846' }}>
                {activeService.fullDesc}
              </p>

              <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#567790', marginBottom: '0.75rem' }}>
                CORE DELIVERABLES:
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.75rem' }}>
                {activeService.deliverables.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      padding: '0.55rem 0.95rem',
                      borderRadius: '10px',
                      background: 'rgba(94, 178, 242, 0.12)',
                      border: '1px solid rgba(94, 178, 242, 0.22)',
                      color: '#002846',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                onClick={() => setActiveService(null)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  color: '#002846',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <span>{activeService.ctaText}</span>
                <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </div>
        )}

        <div ref={footRef} className="hrh-foot" style={{ zIndex: 1 }}>
          <p className="hrh-bio hrh-fade" style={{ color: '#002846' }}>
            {bio}
          </p>
          <span className="hrh-hint hrh-fade">{scrollHint}</span>
        </div>

        {showNav && (
          <nav className="hrh-nav hrh-fade" aria-label="Main">
            <a href="#top" className="hrh-brand">
              <img src="/LOGO/logo-09.webp" alt="" width="24" height="24" />
              <span>{brand}</span>
            </a>
            <div className="hrh-links">
              {links.map((l, i) => (
                <React.Fragment key={l.label}>
                  {i > 0 && <span aria-hidden="true">/</span>}
                  <a href={l.href}>{l.label}</a>
                </React.Fragment>
              ))}
            </div>
            <a href={cta.href} className="hrh-cta-pill">
              {cta.label}
            </a>
          </nav>
        )}
      </div>
    </section>
  );
}
