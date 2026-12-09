"use client"

import * as React from "react"

/**
 * HelixRibbonHero — a portfolio hero on a flat colour field. The name lands
 * letter by letter beside a small portrait; scrolling pulls the two lines of
 * the name apart while a ribbon of project screenshots, bent around a helix,
 * rises through the screen and spins past. When it has gone, the projects drop
 * into a captioned grid.
 *
 * The section pins its stage for "screens" screen heights of scroll. "height"
 * is the stage height and must be a definite length (default 100svh).
 * autoPlay (off by default) runs the scroll story on a loop for an unattended
 * preview; the first wheel, touch, key or scroll hands control back.
 */

export type HelixProject = {
  /** Screenshot, about 3:2. */
  src: string
  /** Optional source aspect ratio for fitting logos into the animated ribbon. */
  aspectRatio?: number
  /** Caption under the card in the closing grid. */
  title: string
  /** Optional destination opened when the settled project card is activated. */
  href?: string
}

export interface HelixRibbonHeroProps {
  /** Stage height. Must be a definite length. */
  height?: string
  /** Screen heights of scroll the story takes. */
  screens?: number
  /** First hero headline block (up to 2 lines separated by \n). */
  greeting?: string
  /** Second hero headline block (up to 2 lines separated by \n; last line highlighted in lime). */
  name?: string
  /** Optional eyebrow badge above the headline. */
  eyebrow?: string
  /** Optional discipline labels next to the project count pill. */
  disciplines?: string
  portrait?: string
  portraitAlt?: string
  /** Up to sixteen ride the ribbon and appear in the closing grid. */
  projects?: HelixProject[]
  /** Optional imagery used only by the animated ribbon. */
  ribbonProjects?: HelixProject[]
  brand?: string
  links?: { label: string; href: string }[]
  cta?: { label: string; href: string }
  /** Small label beside the headline. */
  count?: string
  bio?: string
  scrollHint?: string
  /** Field colour. */
  background?: string
  /** Type colour. */
  foreground?: string
  autoPlay?: boolean
  /** Hide the built-in navigation when the page renders a shared site navbar. */
  showNav?: boolean
  /** Google Fonts stylesheet, or null to bring your own Anton and Inter Tight. */
  fontHref?: string | null
  /** Overrides the body/UI font (default Inter Tight). */
  fontSans?: string
  /** Overrides the display/headline font (default Anton). */
  fontDisplay?: string
  className?: string
}

const FONT_HREF = "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@500;600;700&display=swap"
const IMG = "https://kedhar-components.pages.dev/helix-ribbon-hero/"

const DEFAULT_PROJECTS: HelixProject[] = [
  { src: IMG + "client-01.webp", title: "Client 01" },
  { src: IMG + "client-02.webp", title: "Client 02" },
  { src: IMG + "client-03.webp", title: "Client 03" },
  { src: IMG + "client-04.webp", title: "Client 04" },
  { src: IMG + "client-05.webp", title: "Client 05" },
  { src: IMG + "client-06.webp", title: "Client 06" },
  { src: IMG + "client-07.webp", title: "Client 07" },
  { src: IMG + "client-08.webp", title: "Client 08" },
  { src: IMG + "client-09.webp", title: "Index" },
  { src: IMG + "client-10.webp", title: "Journal" },
  { src: IMG + "client-11.webp", title: "Studio" },
  { src: IMG + "client-12.webp", title: "Archive" },
]

const DEFAULT_LINKS = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#" },
  { label: "About", href: "#" },
  { label: "Contact", href: "mailto:harshadnimble@gmail.com" },
]

// #region motion
export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
/** 0 before a, 1 after b, linear between. */
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
export const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t)

/** Scroll windows of the story, 0 to 1 over the pin. */
export const PHASE = {
  bio: [0, 0.06],
  split: [0.08, 0.36],
  helix: [0.02, 0.62],
  grid: [0.53, 0.63],
  gridStagger: 0.026,
  gridScroll: [0.8, 1],
  /** reduced motion: fades in place instead */
  calmOut: [0.04, 0.2],
  calmIn: [0.42, 0.58],
}

/** Cards per helix turn, and the turn's rise in card heights. */
export const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 }

/** Headline lines slide apart: line one right, line two left, by this fraction of the width. */
export function headline(p: number) {
  const t = easeInOut(seg(p, PHASE.split[0], PHASE.split[1]))
  return { l1: t, l2: -t, gone: t >= 1 }
}

/** Where the ribbon is: rise 0 = hidden below, 1 = gone above; spin in radians. */
export function helix(p: number) {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1])
  return { rise: easeSine(t) * 0.35 + t * 0.65, spin: -0.85 * Math.PI + t * 2.1 * Math.PI, t }
}

/** Landing progress of grid card i. */
export function gridCard(p: number, i: number) {
  const a = PHASE.grid[0] + i * PHASE.gridStagger
  return easeOut(seg(p, a, a + (PHASE.grid[1] - PHASE.grid[0])))
}

export function gridScroll(p: number) {
  return easeInOut(seg(p, PHASE.gridScroll[0], PHASE.gridScroll[1]))
}

/** Autoplay: play forward, hold on the grid, rewind, rest on the hero, repeat. */
export const AUTO = { play: 10000, hold: 2400, rewind: 3400, rest: 1600 }
export function autoProgress(ms: number) {
  const cycle = AUTO.play + AUTO.hold + AUTO.rewind + AUTO.rest
  const m = ((ms % cycle) + cycle) % cycle
  if (m < AUTO.play) return easeSine(m / AUTO.play)
  if (m < AUTO.play + AUTO.hold) return 1
  if (m < AUTO.play + AUTO.hold + AUTO.rewind) return 1 - easeSine((m - AUTO.play - AUTO.hold) / AUTO.rewind)
  return 0
}
// #endregion

const CSS = [
  ".hrh-root{position:relative;width:100%;isolation:isolate}",
  ".hrh-root img{max-width:none;display:block}",
  ".hrh-stage{position:sticky;top:0;overflow:hidden;color:var(--hrh-fg);background:var(--hrh-bg);--hrh-g:clamp(16px,2.2vw,32px);font-family:var(--hrh-font-sans,'Inter Tight'),ui-sans-serif,system-ui,sans-serif}",
  ".hrh-view{position:absolute;inset:0;perspective-origin:50% 50%}",
  ".hrh-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}",
  ".hrh-line{white-space:nowrap;font-family:var(--hrh-font-display,Anton),Impact,'Arial Narrow',sans-serif;font-weight:900;line-height:0.94;letter-spacing:-0.02em;text-transform:uppercase}",
  ".hrh-ch{display:inline-block}",
  ".hrh-hero{position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;padding:calc(var(--hrh-g) * 2.2) var(--hrh-g) calc(var(--hrh-g) * 2.6);pointer-events:none}",
  ".hrh-hero-grid{width:100%;max-width:1360px;display:grid;grid-template-columns:1.12fr 0.88fr;align-items:center;gap:clamp(24px,4vw,64px)}",
  ".hrh-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:9999px;border:1px solid rgba(194,242,46,0.45);background:rgba(194,242,46,0.08);box-shadow:0 0 22px rgba(194,242,46,0.16);font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#C2F22E;width:fit-content}",
  ".hrh-badge-dot{width:6px;height:6px;border-radius:9999px;background:#C2F22E;box-shadow:0 0 8px #C2F22E}",
  ".hrh-stack{display:flex;flex-direction:column;margin-top:clamp(14px,2vw,22px)}",
  ".hrh-stack-line{font-size:clamp(38px,5.6vw,90px);color:#f6f6ef}",
  ".hrh-stack-lime{color:#C2F22E}",
  ".hrh-meta{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:clamp(16px,2.2vw,26px)}",
  ".hrh-count-pill{display:inline-flex;align-items:center;padding:6px 14px;border-radius:9999px;border:1px solid rgba(255,255,255,0.18);background:rgba(255,255,255,0.04);font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:rgba(255,255,255,0.88)}",
  ".hrh-disc{font-size:11px;font-weight:500;letter-spacing:0.16em;text-transform:uppercase;color:rgba(255,255,255,0.56)}",
  ".hrh-card-wrap{display:flex;justify-content:flex-end;width:100%}",
  ".hrh-hud{position:relative;width:100%;max-width:420px;aspect-ratio:1/1;border-radius:24px;border:1px solid rgba(255,255,255,0.16);background:rgba(22,24,19,0.84);backdrop-filter:blur(16px);padding:20px;box-shadow:0 24px 64px rgba(0,0,0,0.55);display:flex;align-items:center;justify-content:center;overflow:hidden}",
  ".hrh-hud-ring{position:relative;width:72%;aspect-ratio:1/1;border-radius:9999px;border:2.5px solid #C2F22E;box-shadow:0 0 32px rgba(194,242,46,0.42),inset 0 0 18px rgba(194,242,46,0.18);overflow:hidden;background:#10120f;z-index:2}",
  ".hrh-hud-ring img{width:100%;height:100%;object-fit:cover}",
  ".hrh-root:not([data-ready=true]) .hrh-view,.hrh-root:not([data-ready=true]) .hrh-hero,.hrh-root:not([data-ready=true]) .hrh-fade{visibility:hidden}",
  ".hrh-root[data-ready=true] .hrh-ch{animation:hrh-rise .7s cubic-bezier(.2,.75,.2,1) both}",
  ".hrh-root[data-ready=true] .hrh-hud{animation:hrh-port .85s cubic-bezier(.2,.75,.2,1) .28s both}",
  ".hrh-root[data-ready=true] .hrh-fade{animation:hrh-fade .7s ease-out .5s both}",
  "@media (max-width:960px){.hrh-hero-grid{grid-template-columns:1fr;text-align:center;justify-items:center;gap:20px}.hrh-badge{margin:0 auto}.hrh-meta{justify-content:center}.hrh-card-wrap{justify-content:center}.hrh-hud{max-width:250px;padding:14px}.hrh-stack-line{font-size:clamp(32px,9.2vw,52px)}}",
  ".hrh-nav{position:absolute;left:0;right:0;top:0;z-index:6;display:flex;align-items:center;justify-content:space-between;padding:var(--hrh-g);padding-top:calc(var(--hrh-g) * .7);padding-bottom:calc(var(--hrh-g) * .7);background:var(--hrh-bg);font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1}",
  ".hrh-nav a{color:inherit;text-decoration:none}",
  ".hrh-nav a:hover{opacity:.7}",
  ".hrh-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:.7em;white-space:nowrap}",
  ".hrh-links span{opacity:.75}",
  ".hrh-foot{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:var(--hrh-g)}",
  ".hrh-bio{margin:0;max-width:24em;font-size:clamp(17px,1.3vw,22px);font-weight:400;line-height:1.22;letter-spacing:-0.01em}",
  ".hrh-hint{font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1;white-space:nowrap}",
  ".hrh-grid{position:absolute;inset:0;z-index:5;pointer-events:none}",
  ".hrh-card{position:absolute;left:0;top:0;opacity:0;pointer-events:none;color:inherit;text-decoration:none}",
  ".hrh-card-img{position:relative;overflow:hidden;background:#eee;border-radius:clamp(10px,1.4vw,18px);box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 16px 30px -18px rgba(0,0,0,.6)}",
  ".hrh-card-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.2,.75,.2,1),filter .5s ease}",
  ".hrh-card[href]:hover .hrh-card-img img{transform:scale(1.07)}",
  ".hrh-card[href]:hover .hrh-card-img{box-shadow:0 1px 0 rgba(255,255,255,.08) inset,0 22px 38px -16px rgba(0,0,0,.65)}",
  ".hrh-cap{display:flex;justify-content:space-between;padding-top:10px;font-size:12px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;line-height:1}",
  "@keyframes hrh-rise{from{transform:translateY(60%);filter:blur(12px);opacity:0}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}",
  "@keyframes hrh-port{from{clip-path:inset(0 0 100% 0);filter:blur(8px)}to{clip-path:inset(0 0 0 0);filter:blur(0)}}",
  "@keyframes hrh-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
  "@media (max-width:719px){.hrh-links{display:none}}",
  "@media (prefers-reduced-motion:reduce){.hrh-root[data-ready=true] .hrh-ch,.hrh-root[data-ready=true] .hrh-port,.hrh-root[data-ready=true] .hrh-fade{animation:none}}",
].join("\n")

const px = (v: number) => v.toFixed(2) + "px"

function prefersReduced() {
  return typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export default function HelixRibbonHero({
  height = "100svh",
  screens = 5,
  greeting = "Harshad\nNimble",
  name = "Selected\nWork",
  eyebrow = "Portfolio · Harshad Nimble",
  disciplines = "Motion · UI/UX · Branding",
  portrait = IMG + "portrait.webp",
  portraitAlt = "Portrait of Kedhareswer",
  projects = DEFAULT_PROJECTS,
  ribbonProjects,
  brand = "Kedhareswer",
  links = DEFAULT_LINKS,
  cta = { label: "Book a call", href: "mailto:harshadnimble@gmail.com" },
  count = "( 12 projects )",
  bio = "Kedhareswer is a designer and front-end developer making interfaces, identities and motion for Client 1, Client 2 and Client 3.",
  scrollHint = "Scroll down",
  background = "#f2140c",
  foreground = "#f7f3ee",
  autoPlay = false,
  showNav = true,
  fontHref = FONT_HREF,
  fontSans,
  fontDisplay,
  className,
}: HelixRibbonHeroProps) {
  const rootRef = React.useRef(null as HTMLElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const viewRef = React.useRef(null as HTMLDivElement | null)
  const groupRef = React.useRef(null as HTMLDivElement | null)
  const screwRef = React.useRef(null as HTMLDivElement | null)
  const l1Ref = React.useRef(null as HTMLSpanElement | null)
  const l2Ref = React.useRef(null as HTMLSpanElement | null)
  const portRef = React.useRef(null as HTMLDivElement | null)
  const countRef = React.useRef(null as HTMLDivElement | null)
  const footRef = React.useRef(null as HTMLDivElement | null)
  const gridRef = React.useRef(null as HTMLDivElement | null)
  // The ribbon leaves as the selected project cards arrive in the closing grid.
  const ribbon = (ribbonProjects ?? projects).slice(0, 16).reverse()
  const tiles = projects
  const [ready, setReady] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  // Lay out once the faces are in (or after 2.5 s without them), so the
  // headline is measured once and its intro plays once.
  React.useEffect(() => {
    let live = true
    const go = () => {
      if (!live) return
      setReduced(prefersReduced())
      setReady(true)
    }
    const fonts = typeof document !== "undefined" ? document.fonts : undefined
    const t = window.setTimeout(go, 2500)
    // custom font overrides are plain CSS (e.g. a var()), not a loadable
    // font shorthand, so only probe-load when still on the built-in faces
    if (fonts && !fontDisplay && !fontSans) {
      Promise.all([fonts.load("400 100px Anton"), fonts.load("700 13px 'Inter Tight'")])
        .catch(() => undefined)
        .then(go)
    } else {
      Promise.resolve().then(go)
    }
    return () => {
      live = false
      window.clearTimeout(t)
    }
  }, [fontDisplay, fontSans])

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const view = viewRef.current
    const group = groupRef.current
    const screw = screwRef.current
    const l1 = l1Ref.current
    const l2 = l2Ref.current
    const port = portRef.current
    const countEl = countRef.current
    const foot = footRef.current
    const grid = gridRef.current
    if (!ready || !root || !stage || !view || !group || !screw || !l1 || !l2 || !port || !countEl || !foot || !grid) return
    const slices = Array.from(screw.children) as HTMLDivElement[]
    const cards = Array.from(grid.children) as HTMLElement[]
    const n = ribbon.length
    const S = HELIX.slices

    // ---- layout, redone on resize and when the fonts land ----
    const L = {
      W: 0, H: 0, R: 0, cw: 0, ch: 0, pitch: 0, dTheta: 0, persp: 0,
      cols: 3, slot: [] as { x: number; y: number }[], tw: 0, th: 0, gridH: 0, top: 0, g: 0,
    }
    const layout = () => {
      const W = stage.clientWidth
      const H = stage.clientHeight
      if (!W || !H) return
      L.W = W
      L.H = H
      const mobile = W < 720
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 24
      L.g = g

      // helix
      const U = Math.max(Math.min(W, H * 1.6), H * 0.62)
      L.cw = U * 0.4
      L.ch = L.cw / 1.5
      L.dTheta = (Math.PI * 2) / HELIX.perTurn
      L.R = L.cw / L.dTheta
      L.pitch = L.ch * HELIX.pitch
      L.persp = U * 1.05
      view.style.perspective = px(L.persp)
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2)
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2)
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI
      // two faces per slice, both readable: the back one is turned round and
      // shows the mirror segment, so the ribbon never shows reversed text
      for (let k = 0; k < slices.length; k++) {
        const back = k % 2
        const i = Math.floor(k / (2 * S))
        const j = Math.floor(k / 2) % S
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S)
        const y = -(L.pitch * a) / (Math.PI * 2)
        const el = slices[k]
        const aspectRatio = ribbon[i]?.aspectRatio
        const imageW = aspectRatio
          ? Math.min(L.cw, L.ch * aspectRatio)
          : L.cw
        const imageH = aspectRatio ? imageW / aspectRatio : L.ch
        const imageX = (L.cw - imageW) / 2
        const imageY = (L.ch - imageH) / 2
        // 1px of overlap each side hides the anti-aliasing hairline at every seam
        el.style.width = px(sw + 2)
        el.style.height = px(L.ch)
        el.style.backgroundSize = px(imageW) + " " + px(imageH)
        el.style.backgroundPosition = px(imageX + 1 - (back ? S - 1 - j : j) * sw) + " " + px(imageY)
        el.style.backgroundColor = aspectRatio ? "#f6f4ef" : ""
        el.style.transform =
          "rotateY(" + ((a * 180) / Math.PI).toFixed(3) + "deg) translate3d(" + px(-sw / 2 - 1) + "," + px(y - L.ch / 2 + dy / 2) + "," + px(L.R) + ") skewY(" + (-skew).toFixed(3) + "deg)" + (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "")
      }

      // grid
      const cols = mobile ? (tiles.length > 8 ? 3 : 2) : tiles.length > 6 ? 4 : 3
      const gx = mobile ? 12 : Math.round(g * 0.9)
      const gy = mobile ? 22 : Math.round(g * 1.2)
      const navH = (stage.querySelector(".hrh-nav") as HTMLElement).offsetHeight
      L.cols = cols
      L.tw = (W - 2 * g - (cols - 1) * gx) / cols
      L.th = L.tw / 1.5
      const capRow = 22
      const rows = Math.ceil(tiles.length / cols)
      L.gridH = rows * (L.th + capRow) + (rows - 1) * gy
      L.top = navH + (mobile ? 12 : g * 0.6)
      L.slot = tiles.map((_, i) => ({ x: g + (i % cols) * (L.tw + gx), y: Math.floor(i / cols) * (L.th + capRow + gy) }))
      cards.forEach((c) => {
        const img = c.firstElementChild as HTMLElement
        img.style.width = px(L.tw)
        img.style.height = px(L.th)
        c.style.width = px(L.tw)
      })
      draw(true)
    }

    // ---- per frame ----
    let cur = 0
    let goal = 0
    const shade = new Float32Array(slices.length).fill(-1)
    const draw = (force?: boolean) => {
      const p = cur
      const { W, H } = L
      if (!W) return
      const calm = reduced

      // headline + chrome
      const hd = headline(p)
      const out = calm ? 1 - seg(p, PHASE.calmOut[0], PHASE.calmOut[1]) : 1
      const heroOp = calm ? out : hd.gone ? 0 : Math.max(0, 1 - seg(p, PHASE.split[0], PHASE.split[1]) * 1.15)
      const shift = W * 0.65
      l1.style.transform = "translate3d(" + px(calm ? 0 : hd.l1 * shift) + ",0,0)"
      l1.style.opacity = String(heroOp)
      l2.style.transform = "translate3d(" + px(calm ? 0 : hd.l2 * shift) + ",0,0)"
      l2.style.opacity = String(heroOp)
      port.style.transform = "translate3d(" + px(calm ? 0 : hd.l1 * shift) + ",0,0)"
      port.style.opacity = String(heroOp)
      const bioT = calm ? 1 - out : seg(p, PHASE.bio[0], PHASE.bio[1])
      foot.style.opacity = String(1 - bioT)
      foot.style.transform = "translateY(" + px(bioT * 40) + ")"
      const cT = calm ? 1 - out : seg(p, PHASE.split[0], PHASE.split[0] + 0.14)
      countEl.style.opacity = String(1 - cT)
      countEl.style.transform = "translateY(" + px(cT * 14) + ")"

      // helix
      const hx = helix(p)
      if (calm || hx.t <= 0 || hx.t >= 1) {
        group.style.visibility = "hidden"
      } else {
        group.style.visibility = "visible"
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2)
        const reach = H / 2 + span / 2 + L.ch * 1.6
        const rise = reach - hx.rise * 2 * reach
        const phi = hx.spin
        const screwY = -(L.pitch * phi) / (Math.PI * 2)
        const centre = -(span / 2) + screwY
        group.style.transform =
          "translate3d(" + px(-W * 0.04) + "," + px(rise - centre) + "," + px(-L.R) + ") rotateZ(" + HELIX.tiltZ + "deg) rotateX(" + HELIX.tiltX + "deg)"
        screw.style.transform = "rotateY(" + ((phi * 180) / Math.PI).toFixed(3) + "deg) translateY(" + px(screwY) + ")"
        for (let k = 0; k < slices.length; k++) {
          const i = Math.floor(k / (2 * S))
          const j = Math.floor(k / 2) % S
          const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi
          const c = k % 2 ? -Math.cos(a) : Math.cos(a)
          if (c < -0.05) continue
          const b = 0.66 + 0.34 * Math.max(0, c)
          if (force || Math.abs(b - shade[k]) > 0.015) {
            shade[k] = b
            slices[k].style.filter = "brightness(" + b.toFixed(3) + ")"
          }
        }
      }

      // grid
      const scrollY = gridScroll(p)
      const avail = H - L.top - L.g
      const landY = H * 0.4
      const endY = L.gridH <= avail ? L.top + (avail - L.gridH) / 2 : H - L.g - L.gridH
      const baseY = landY + (endY - landY) * scrollY
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i]
        const slot = L.slot[i]
        const t = calm ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1]) : gridCard(p, i)
        el.style.pointerEvents = el.hasAttribute("href") && t >= 0.98 ? "auto" : "none"
        if (t <= 0) {
          el.style.opacity = "0"
          continue
        }
        const img = el.firstElementChild as HTMLElement
        const cap = el.lastElementChild as HTMLElement
        // a gentle alternating tilt once landed, for a scrapbook feel
        const tilt = ((i * 7) % 5) - 2
        if (calm) {
          el.style.opacity = String(t)
          el.style.transform = "translate(" + px(slot.x) + "," + px(baseY + slot.y) + ")"
          img.style.width = px(L.tw)
          img.style.height = px(L.th)
          cap.style.opacity = "1"
          continue
        }
        // from the top edge, where the ribbon left, larger and tipped back
        const k = 1 - t
        const grow = 1 + 0.4 * k
        const w = L.tw * grow
        const h = L.th * grow
        // each card arrives from its own side, so none crosses a landed one:
        // the first row from the left, the top and the right, later rows from below
        const row = Math.floor(i / L.cols)
        const col = i % L.cols
        const sx = slot.x - (w - L.tw) / 2
        const sy = baseY + slot.y
        let fromX = sx
        let fromY = sy
        if (row > 0) fromY = H + h * 0.1
        else if (col === 0) fromX = -w * 1.05
        else if (col === L.cols - 1) fromX = W + w * 0.05
        else fromY = -h * 1.05
        const x = sx + (fromX - sx) * k
        const y = sy + (fromY - sy) * k
        img.style.width = px(w)
        img.style.height = px(h)
        el.style.width = px(w)
        el.style.opacity = String(Math.min(1, t * 3))
        img.style.filter = k > 0.01 ? "blur(" + (k * 7).toFixed(2) + "px)" : ""
        el.style.transform =
          "translate(" + px(x) + "," + px(y) + ") perspective(" + px(L.persp) + ") rotateX(" + (k * 16).toFixed(2) + "deg) rotateZ(" + (tilt * t).toFixed(2) + "deg)"
        cap.style.opacity = String(seg(t, 0.8, 1))
      }
    }

    // ---- scroll, autoplay, loop ----
    const target = () => {
      const r = root.getBoundingClientRect()
      const run = r.height - stage.offsetHeight
      return run > 0 ? clamp01(-r.top / run) : 0
    }
    // autoplay only from the top of the scene, and never under reduced motion
    let auto = autoPlay && !reduced && target() < 0.002
    let autoT0 = -1
    const INTRO = 1400
    const stop = () => {
      if (!auto) return
      auto = false
      goal = target()
    }
    let raf = 0
    let last = performance.now()
    const start = last
    const tick = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      if (auto) {
        if (now - start > INTRO) {
          if (autoT0 < 0) autoT0 = now
          goal = autoProgress(now - autoT0)
        } else goal = 0
      } else goal = target()
      if (reduced) cur = goal
      else {
        const k = 1 - Math.exp(-dt / (auto ? 40 : 110))
        cur += (goal - cur) * k
        if (Math.abs(goal - cur) < 0.00005) cur = goal
      }
      draw()
      raf = visible ? requestAnimationFrame(tick) : 0
    }
    // the loop sleeps while the scene is off screen
    let visible = true
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(root)
    const onUser = () => stop()
    const onScroll = () => {
      if (auto && Math.abs(target() - 0) > 0.002) stop()
    }
    window.addEventListener("wheel", onUser, { passive: true })
    window.addEventListener("touchstart", onUser, { passive: true })
    window.addEventListener("keydown", onUser)
    window.addEventListener("scroll", onScroll, { passive: true })
    const ro = new ResizeObserver(() => layout())
    ro.observe(stage)
    layout()
    cur = auto ? 0 : target()
    draw(true)
    root.setAttribute("data-ready", "true")
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("wheel", onUser)
      window.removeEventListener("touchstart", onUser)
      window.removeEventListener("keydown", onUser)
      window.removeEventListener("scroll", onScroll)
    }
  }, [ready, reduced, autoPlay, greeting, name, ribbon.length, tiles.length])

  const letters = (text: string, delay0: number) =>
    Array.from(text).map((c, i) => (
      <span key={i} className="hrh-ch" style={{ animationDelay: delay0 + i * 0.035 + "s" }}>
        {c === " " ? <span style={{ display: "inline-block", width: "0.18em" }} /> : c}
      </span>
    ))
  const topLines = greeting.split("\n").filter(Boolean)
  const bottomLines = name.split("\n").filter(Boolean)

  return (
    <section
      ref={rootRef}
      className={"hrh-root" + (className ? " " + className : "")}
      style={{
        height: "calc(" + height + " * " + (screens + 1) + ")",
        ["--hrh-bg" as string]: background,
        ["--hrh-fg" as string]: foreground,
        ...(fontSans ? { ["--hrh-font-sans" as string]: fontSans } : null),
        ...(fontDisplay ? { ["--hrh-font-display" as string]: fontDisplay } : null),
      }}
      aria-label={(greeting + " " + name).replace(/\n/g, " ")}
    >
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <style>{CSS}</style>
      <div ref={stageRef} className="hrh-stage" style={{ height, width: "100%" }}>
        {/* 2-Column Executive Hero Overlay */}
        <div className="hrh-hero">
          <div className="hrh-hero-grid">
            <div>
              {eyebrow && (
                <div className="hrh-badge hrh-fade">
                  <span className="hrh-badge-dot" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </div>
              )}

              <h1 className="hrh-stack" style={{ margin: 0 }} aria-label={(greeting + " " + name).replace(/\n/g, " ")}>
                <span ref={l1Ref} className="hrh-line" style={{ display: "block" }}>
                  {topLines.map((line, idx) => (
                    <span key={line} className="hrh-stack-line" style={{ display: "block" }}>
                      {letters(line, 0.06 + idx * 0.14)}
                    </span>
                  ))}
                </span>
                <span ref={l2Ref} className="hrh-line" style={{ display: "block" }}>
                  {bottomLines.map((line, idx) => {
                    const isLast = idx === bottomLines.length - 1
                    return (
                      <span
                        key={line}
                        className={"hrh-stack-line" + (isLast ? " hrh-stack-lime" : "")}
                        style={{ display: "block" }}
                      >
                        {letters(line, 0.34 + idx * 0.14)}
                      </span>
                    )
                  })}
                </span>
              </h1>

              <div ref={countRef} className="hrh-meta hrh-fade">
                <span className="hrh-count-pill">{count}</span>
                {disciplines && <span className="hrh-disc">· {disciplines}</span>}
              </div>
            </div>

            <div className="hrh-card-wrap">
              <div ref={portRef} className="hrh-hud">
                {/* Diagonal orbital lime accent behind the circular portrait */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 320"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
                  fill="none"
                >
                  <line x1="34" y1="286" x2="286" y2="34" stroke="#C2F22E" strokeOpacity="0.48" strokeWidth="1.2" />
                  <circle cx="52" cy="268" r="3" fill="#C2F22E" />
                  <circle cx="268" cy="52" r="3" fill="#C2F22E" />
                  {/* Top-right target reticle */}
                  <circle cx="284" cy="36" r="7" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
                  <line x1="284" y1="25" x2="284" y2="47" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
                  <line x1="273" y1="36" x2="295" y2="36" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
                  {/* Bottom-left target reticle */}
                  <circle cx="36" cy="284" r="6" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
                  <line x1="36" y1="274" x2="36" y2="294" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
                  <line x1="26" y1="284" x2="46" y2="284" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
                </svg>

                {/* Top-left role readout */}
                <span
                  style={{
                    position: "absolute",
                    left: 20,
                    top: 18,
                    fontSize: 9,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    lineHeight: 1.35,
                    color: "rgba(255,255,255,0.58)",
                  }}
                >
                  Creative Director ·
                  <br />
                  Motion Designer
                </span>

                {/* Glowing Circular Portrait */}
                <div className="hrh-hud-ring">
                  <img src={portrait} alt={portraitAlt} width={480} height={600} draggable={false} />
                </div>

                {/* Bottom-right equalizer bars */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 68 24"
                  style={{ position: "absolute", right: 20, bottom: 16, width: 64, height: 22 }}
                  fill="none"
                >
                  {[
                    { x: 2, h: 6, lime: true },
                    { x: 8, h: 14, lime: true },
                    { x: 14, h: 20, lime: true },
                    { x: 20, h: 11, lime: true },
                    { x: 26, h: 16, lime: true },
                    { x: 32, h: 8, lime: false },
                    { x: 38, h: 13, lime: false },
                    { x: 44, h: 18, lime: false },
                    { x: 50, h: 10, lime: false },
                    { x: 56, h: 15, lime: false },
                    { x: 62, h: 7, lime: false },
                  ].map((bar) => (
                    <rect
                      key={bar.x}
                      x={bar.x}
                      y={(24 - bar.h) / 2}
                      width="2.5"
                      height={bar.h}
                      rx="1.25"
                      fill={bar.lime ? "#C2F22E" : "rgba(255,255,255,0.45)"}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div ref={viewRef} className="hrh-view">
          <div className="hrh-scene">
            <div ref={groupRef} className="hrh-group" aria-hidden="true" style={{ visibility: "hidden" }}>
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((pr, i) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                    <div key={i + "-" + j} className="hrh-slice" style={{ backgroundImage: "url(" + JSON.stringify(pr.src) + ")" }} />
                  )),
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={gridRef} className="hrh-grid">
          {tiles.map((pr, i) => (
            <a
              key={i}
              className="hrh-card"
              href={pr.href}
              target={pr.href ? "_blank" : undefined}
              rel={pr.href ? "noreferrer" : undefined}
              aria-label={pr.href ? `Open ${pr.title} project in a new tab` : undefined}
            >
              <div className="hrh-card-img">
                <img src={pr.src} alt={pr.title} width={720} height={480} style={{ maxWidth: "none" }} loading="lazy" draggable={false} />
              </div>
              <div className="hrh-cap" style={{ opacity: 0 }}>
                <span>{pr.title}</span>
                <span>
                  {i + 1}/{tiles.length}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div ref={footRef} className="hrh-foot">
          <p className="hrh-bio hrh-fade">{bio}</p>
          <span className="hrh-hint hrh-fade">{scrollHint}</span>
        </div>

        <nav className="hrh-nav hrh-fade" aria-label="Main" style={{ visibility: showNav ? "visible" : "hidden" }}>
          <a href="#">{brand}</a>
          <div className="hrh-links">
            {links.map((l, i) => (
              <React.Fragment key={l.label}>
                {i > 0 && <span aria-hidden="true">/</span>}
                <a href={l.href}>{l.label}</a>
              </React.Fragment>
            ))}
          </div>
          <a href={cta.href}>{cta.label}</a>
        </nav>
      </div>
    </section>
  )
}
