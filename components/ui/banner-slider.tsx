"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BannerSlideItem {
  src: string;
  title: string;
  category?: string;
}

export interface BannerSliderProps {
  items: BannerSlideItem[];
  badge?: string;
  title?: React.ReactNode;
  subtitle?: string;
  portfolioHref?: string;
  interval?: number;
  className?: string;
}

const ease = [0.42, 0, 0, 1] as const;

/** Signed distance from the centre, wrapped so the loop has no seam. */
function wrapDist(i: number, pos: number, n: number) {
  let d = (((i - pos) % n) + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

function CoverflowBannerCard({
  item,
  index,
  n,
  pos,
  stepX,
}: {
  item: BannerSlideItem;
  index: number;
  n: number;
  pos: MotionValue<number>;
  stepX: number;
}) {
  const x = useTransform(pos, (p) => {
    const d = wrapDist(index, p, n);
    return d * stepX - Math.sign(d) * Math.pow(Math.abs(d), 1.35) * 6;
  });
  const scale = useTransform(pos, (p) => Math.max(0.56, 1 - Math.abs(wrapDist(index, p, n)) * 0.105));
  const rotateY = useTransform(pos, (p) => Math.max(-26, Math.min(26, -wrapDist(index, p, n) * 7.5)));
  const opacity = useTransform(pos, (p) => {
    const a = Math.abs(wrapDist(index, p, n));
    return a <= 3.6 ? 1 : Math.max(0, 1 - (a - 3.6) * 2.2);
  });
  const dimOpacity = useTransform(pos, (p) => Math.min(0.42, Math.abs(wrapDist(index, p, n)) * 0.1));
  const zIndex = useTransform(pos, (p) => Math.round(50 - Math.abs(wrapDist(index, p, n)) * 10));

  return (
    <motion.div
      data-banner-index={index}
      aria-label={item.title}
      style={{ x, scale, rotateY, opacity, zIndex, transformStyle: "preserve-3d" }}
      className="group absolute left-1/2 top-1/2 -ml-[calc(var(--bw)/2)] -mt-[calc(var(--bh)/2)] h-[var(--bh)] w-[var(--bw)] cursor-pointer overflow-hidden rounded-xl border border-white/12 bg-[#121411] shadow-[0_24px_64px_rgba(0,0,0,0.75)] transition-colors hover:border-[#C2F22E]/60"
    >
      <div className="relative h-full w-full overflow-hidden bg-[#0d0e0c]">
        <Image
          src={item.src}
          alt={item.title}
          width={1400}
          height={2939}
          sizes="(max-width: 640px) 220px, 280px"
          draggable={false}
          className="pointer-events-none h-full w-full select-none object-cover object-top"
        />
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 bg-black"
        />
      </div>
    </motion.div>
  );
}

export function BannerSlider({
  items,
  badge = "My Creative Work",
  title = (
    <>
      Selected <span className="text-[#C2F22E]">Projects</span>
    </>
  ),
  subtitle = "Explore a collection of creative work across brand identity, graphic design, motion graphics, UI/UX, and digital campaigns—where strategy meets visual storytelling.",
  portfolioHref = "/portfolio",
  interval = 1800,
  className,
}: BannerSliderProps) {
  const n = items.length;
  const start = 0;
  const pos = useMotionValue(start);
  const [activeIndex, setActiveIndex] = React.useState(start);
  const [hold, setHold] = React.useState(false);
  const [tick, setTick] = React.useState(0);
  const [activeItem, setActiveItem] = React.useState<BannerSlideItem | null>(null);
  const dragging = React.useRef<{ x: number; p: number; moved: boolean } | null>(null);
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.1 });
  const reduce = useReducedMotion();

  const [geo, setGeo] = React.useState({ bw: 248, bh: 470, stepX: 112, h: 500 });
  React.useEffect(() => {
    const fit = () => {
      const vw = window.innerWidth;
      if (vw < 640) {
        const bw = Math.round(Math.min(148, Math.max(126, vw * 0.36)));
        const bh = Math.round(bw * 1.68);
        setGeo({ bw, bh, stepX: Math.round(bw * 0.44), h: bh + 18 });
        return;
      }
      if (vw < 1024) {
        const bw = 215;
        const bh = 410;
        setGeo({ bw, bh, stepX: 84, h: bh + 32 });
        return;
      }
      const avail = Math.min(vw, 1440);
      const bw = Math.round(Math.min(260, Math.max(220, avail * 0.175)));
      const bh = Math.round(bw * 1.9);
      const stepX = Math.round(bw * 0.45);
      setGeo({ bw, bh, stepX, h: bh + 36 });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const target = React.useRef(start);
  const goTo = React.useCallback(
    (to: number) => {
      target.current = to;
      setActiveIndex(((to % n) + n) % n);
      animate(pos, to, { duration: 0.42, ease });
      setTick((t) => t + 1);
    },
    [pos, n],
  );
  const stepBy = (d: number) => goTo(target.current + d);
  const pick = (i: number) => goTo(target.current + Math.round(wrapDist(i, target.current, n)));

  React.useEffect(() => {
    if (!n || !interval || hold || !inView || reduce || activeItem) return;
    const t = setTimeout(() => goTo(target.current + 1), interval);
    return () => clearTimeout(t);
  }, [tick, hold, inView, interval, reduce, activeItem, goTo, n]);

  React.useEffect(() => {
    if (!activeItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeItem]);

  if (!n) return null;

  const pxPerCard = Math.max(60, geo.stepX);

  const onPointerDown = (e: React.PointerEvent) => {
    pos.stop();
    dragging.current = { x: e.clientX, p: pos.get(), moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragging.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    pos.set(d.p - dx / pxPerCard);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const d = dragging.current;
    if (!d) return;
    if (d.moved) {
      const dx = e.clientX - d.x;
      let to = Math.round(pos.get());
      if (to === Math.round(d.p) && Math.abs(dx) > 30) to += dx < 0 ? 1 : -1;
      goTo(to);
    } else {
      const hit = document
        .elementsFromPoint(e.clientX, e.clientY)
        .find((el) => el instanceof HTMLElement && el.dataset.bannerIndex !== undefined) as HTMLElement | undefined;
      if (hit) {
        const idx = Number(hit.dataset.bannerIndex);
        if (Math.abs(wrapDist(idx, target.current, n)) < 0.25) {
          setActiveItem(items[idx]);
        } else {
          pick(idx);
        }
      } else {
        goTo(target.current);
      }
    }
    dragging.current = null;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") stepBy(1);
    if (e.key === "ArrowLeft") stepBy(-1);
  };

  const style = {
    "--bw": `${geo.bw}px`,
    "--bh": `${geo.bh}px`,
    height: geo.h,
    perspective: 1400,
  } as React.CSSProperties;

  return (
    <div ref={ref} className={cn("relative w-full overflow-x-clip", className)}>
      <div className="mx-auto max-w-3xl text-center">
        {badge && (
          <span className="inline-flex items-center rounded-full border border-[#C2F22E]/35 bg-[#C2F22E]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2F22E] sm:px-4 sm:py-1.5 sm:text-[11px]">
            {badge}
          </span>
        )}
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:mt-5 sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-2 max-w-2xl text-xs text-white/60 sm:mt-3 sm:text-base">{subtitle}</p>
        )}
      </div>

      <div className="relative mx-auto mt-5 w-full max-w-[1400px] sm:mt-10">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label="Previous project"
          className="absolute left-2 top-1/2 z-40 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C2F22E]/45 bg-[#121411]/85 text-[#C2F22E] backdrop-blur-md transition-colors hover:bg-[#C2F22E] hover:text-black sm:flex md:left-4"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label="Next project"
          className="absolute right-2 top-1/2 z-40 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C2F22E]/45 bg-[#121411]/85 text-[#C2F22E] backdrop-blur-md transition-colors hover:bg-[#C2F22E] hover:text-black sm:flex md:right-4"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected project banners"
          onKeyDown={onKeyDown}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
          onPointerLeave={() => setHold(false)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative mx-auto w-full cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing"
          style={style}
        >
          {items.map((item, i) => (
            <CoverflowBannerCard
              key={item.src}
              item={item}
              index={i}
              n={n}
              pos={pos}
              stepX={geo.stepX}
            />
          ))}
        </div>

        {/* Pagination dots & mobile arrows */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous project"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C2F22E]/45 bg-[#121411]/85 text-[#C2F22E] transition-colors hover:bg-[#C2F22E] hover:text-black sm:hidden"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Choose project slide">
            {items.map((item, i) => {
              const isCurrent = i === activeIndex;
              return (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show ${item.title}`}
                  onClick={() => pick(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    isCurrent
                      ? "w-6 bg-[#C2F22E] shadow-[0_0_10px_rgba(194,242,46,0.75)]"
                      : "w-1.5 bg-white/25 hover:bg-white/50",
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next project"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C2F22E]/45 bg-[#121411]/85 text-[#C2F22E] transition-colors hover:bg-[#C2F22E] hover:text-black sm:hidden"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {portfolioHref && (
          <div className="mt-4 flex justify-center sm:mt-7">
            <Link
              href={portfolioHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#C2F22E] px-5 py-2.5 text-xs font-bold text-[#111210] shadow-[0_0_28px_rgba(194,242,46,0.4)] transition-transform hover:scale-[1.03] hover:bg-[#b8e632] sm:gap-2.5 sm:px-9 sm:py-4 sm:text-base"
            >
              View Portfolio
              <ArrowRight className="h-3.5 w-3.5 sm:h-5 sm:w-5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#141512] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-display text-base font-semibold text-white">{activeItem.title}</p>
                {activeItem.category && (
                  <p className="text-xs text-[#C2F22E]">{activeItem.category}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#C2F22E] hover:text-[#C2F22E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-y-auto p-3 sm:p-4">
              <Image
                src={activeItem.src}
                alt={activeItem.title}
                width={1400}
                height={2939}
                sizes="(max-width: 768px) 95vw, 640px"
                className="h-auto w-full rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BannerSlider;
