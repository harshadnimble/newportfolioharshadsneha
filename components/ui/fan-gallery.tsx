"use client"

import * as React from "react"
import {
  motion,
  useInView,
  useReducedMotion,
  useMotionValue,
  useTransform,
  animate,
  type MotionValue,
} from "motion/react"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface FanCard {
  src: string
  label: string
  tags: string[]
}

export interface FanGalleryProps {
  title?: React.ReactNode
  cards: FanCard[]
  /** Milliseconds between automatic moves; 0 disables autoplay. */
  interval?: number
  className?: string
  children?: React.ReactNode
}

const ease = [0.42, 0, 0, 1] as const

/** Signed distance from the centre, wrapped so the loop has no seam. */
function wrapDist(i: number, pos: number, n: number) {
  let d = (((i - pos) % n) + n) % n
  if (d > n / 2) d -= n
  return d
}

function Card({
  card,
  index,
  n,
  pos,
  step,
  radius,
}: {
  card: FanCard
  index: number
  n: number
  pos: MotionValue<number>
  step: number
  radius: number
}) {
  const rotate = useTransform(pos, (p) => wrapDist(index, p, n) * step)
  const opacity = useTransform(pos, (p) => {
    const a = Math.abs(wrapDist(index, p, n))
    return a <= 2 ? 1 : Math.max(0, 1 - (a - 2) * 2)
  })
  const zIndex = useTransform(pos, (p) => Math.round(20 - Math.abs(wrapDist(index, p, n)) * 4))

  return (
    <motion.div
      className="absolute left-1/2 top-0 h-[var(--ch)] w-[var(--cw)] -ml-[calc(var(--cw)/2)] overflow-hidden rounded-[12px] bg-[#eceae4]"
      style={{ rotate, opacity, zIndex, transformOrigin: `50% ${radius}px` }}
      data-fan-index={index}
    >
      <img src={card.src} alt={card.label} draggable={false} className="pointer-events-none h-full w-full select-none object-cover" />
    </motion.div>
  )
}

export function FanGallery({
  title = "Selected Projects",
  cards,
  interval = 3600,
  className,
  children,
}: FanGalleryProps) {
  const n = cards.length
  const start = Math.floor(n / 2)
  const pos = useMotionValue(start)
  const [hold, setHold] = React.useState(false)
  const [tick, setTick] = React.useState(0)
  const dragging = React.useRef<{ x: number; p: number; moved: boolean } | null>(null)
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduce = useReducedMotion()

  const [geo, setGeo] = React.useState({ cw: 225, ch: 291, step: 15, radius: 1100, h: 420 })
  React.useEffect(() => {
    const fit = () => {
      const vw = window.innerWidth
      if (vw < 640) {
        const radius = 800
        const cw = Math.min(200, Math.round(vw * 0.5))
        const ch = Math.round(cw * 1.3)
        setGeo({ cw, ch, step: 18, radius, h: ch + 52 })
        return
      }
      const avail = Math.min(vw, 1600) - 48
      const radius = Math.min(1250, Math.round(avail / 1.31))
      const cw = Math.round(radius * 0.205)
      const ch = Math.round(radius * 0.265)
      setGeo({ cw, ch, step: 15, radius, h: Math.round(ch * 0.65 + cw * 0.36 + radius * 0.08 + 12) })
    }
    fit()
    window.addEventListener("resize", fit)
    return () => window.removeEventListener("resize", fit)
  }, [])

  const target = React.useRef(start)
  const goTo = React.useCallback((to: number) => {
    target.current = to
    animate(pos, to, { duration: 0.9, ease })
    setTick((t) => t + 1)
  }, [pos])
  const step = (d: number) => goTo(target.current + d)
  const pick = (i: number) => goTo(target.current + Math.round(wrapDist(i, target.current, n)))

  React.useEffect(() => {
    if (!n || !interval || hold || !inView || reduce) return
    const t = setTimeout(() => goTo(target.current + 1), interval)
    return () => clearTimeout(t)
  }, [tick, hold, inView, interval, reduce, goTo, n])

  if (!n) return null

  const pxPerCard = geo.radius * Math.sin((geo.step * Math.PI) / 180)
  const onPointerDown = (e: React.PointerEvent) => {
    pos.stop()
    dragging.current = { x: e.clientX, p: pos.get(), moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragging.current
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 4) d.moved = true
    pos.set(d.p - dx / pxPerCard)
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const d = dragging.current
    if (!d) return
    if (d.moved) {
      const dx = e.clientX - d.x
      let to = Math.round(pos.get())
      if (to === Math.round(d.p) && Math.abs(dx) > 30) to += dx < 0 ? 1 : -1
      goTo(to)
    } else {
      const hit = document
        .elementsFromPoint(e.clientX, e.clientY)
        .find((el) => el instanceof HTMLElement && el.dataset.fanIndex !== undefined) as HTMLElement | undefined
      if (hit) pick(Number(hit.dataset.fanIndex))
      else goTo(target.current)
    }
    dragging.current = null
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1)
    if (e.key === "ArrowLeft") step(-1)
  }
  const style = { "--cw": `${geo.cw}px`, "--ch": `${geo.ch}px` } as React.CSSProperties

  return (
    <section ref={ref} aria-label={typeof title === "string" ? title : "Selected project gallery"} className={cn("w-full overflow-hidden pt-0 pb-16 md:pb-20", className)}>
      <h2 className="mx-auto max-w-[18ch] px-6 text-center text-[clamp(36px,4.4vw,60px)] font-light leading-[1.08] tracking-[-0.02em] text-white">
        {title}
      </h2>

      <div
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected projects"
        onKeyDown={onKeyDown}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
        onPointerLeave={() => setHold(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative mx-auto mt-8 w-full max-w-[1600px] cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing md:mt-12"
        style={{ ...style, height: geo.h }}
      >
        {cards.map((card, i) => <Card key={card.src} card={card} index={i} n={n} pos={pos} step={geo.step} radius={geo.radius} />)}
      </div>

      {children}

      <Link
        href="/portfolio"
        className="mx-auto mt-6 flex min-h-14 w-fit items-center justify-center gap-3 rounded-full bg-lime px-8 py-4 text-base font-bold text-ink transition-colors hover:bg-lime-dim sm:min-h-16 sm:gap-4 sm:px-12 sm:py-5 sm:text-xl"
      >
        View Portfolio
        <ArrowRight className="size-5" strokeWidth={1.8} />
      </Link>
    </section>
  )
}

export default FanGallery
