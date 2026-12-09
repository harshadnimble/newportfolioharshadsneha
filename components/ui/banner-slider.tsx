"use client";

import * as React from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BannerSlideItem {
  src: string;
  title: string;
  category?: string;
}

export interface BannerSliderProps {
  items: BannerSlideItem[];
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

function ArcBannerCard({
  item,
  index,
  n,
  pos,
  step,
  radius,
}: {
  item: BannerSlideItem;
  index: number;
  n: number;
  pos: MotionValue<number>;
  step: number;
  radius: number;
}) {
  const rotate = useTransform(pos, (p) => wrapDist(index, p, n) * step);
  const opacity = useTransform(pos, (p) => {
    const a = Math.abs(wrapDist(index, p, n));
    return a <= 2 ? 1 : Math.max(0, 1 - (a - 2) * 2);
  });
  const zIndex = useTransform(pos, (p) => Math.round(20 - Math.abs(wrapDist(index, p, n)) * 4));

  return (
    <motion.div
      data-banner-index={index}
      aria-label={item.title}
      style={{ rotate, opacity, zIndex, transformOrigin: `50% ${radius}px` }}
      className="absolute left-1/2 top-0 -ml-[calc(var(--bw)/2)] h-[var(--bh)] w-[var(--bw)] cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-[#111210] shadow-2xl transition-colors hover:border-[#C2F22E]/70"
    >
      <Image
        src={item.src}
        alt={item.title}
        width={1400}
        height={2939}
        sizes="(max-width: 640px) 220px, 320px"
        draggable={false}
        className="pointer-events-none h-full w-full select-none object-cover object-top"
      />
    </motion.div>
  );
}

export function BannerSlider({
  items,
  interval = 3600,
  className,
}: BannerSliderProps) {
  const n = items.length;
  const start = Math.floor(n / 2);
  const pos = useMotionValue(start);
  const [hold, setHold] = React.useState(false);
  const [tick, setTick] = React.useState(0);
  const [activeItem, setActiveItem] = React.useState<BannerSlideItem | null>(null);
  const dragging = React.useRef<{ x: number; p: number; moved: boolean } | null>(null);
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();

  const [geo, setGeo] = React.useState({ bw: 280, bh: 588, step: 15, radius: 1460, h: 680 });
  React.useEffect(() => {
    const fit = () => {
      const vw = window.innerWidth;
      if (vw < 640) {
        const radius = 1050;
        const bw = Math.round(Math.min(230, Math.max(185, vw * 0.52)));
        const bh = Math.round((bw * 2939) / 1400);
        setGeo({ bw, bh, step: 16, radius, h: Math.round(bh * 0.94 + 60) });
        return;
      }
      const avail = Math.min(vw, 1600) - 32;
      const bw = Math.round(Math.min(320, Math.max(220, avail * 0.21)));
      const bh = Math.round((bw * 2939) / 1400);
      const radius = Math.round(bw * 5.2);
      setGeo({
        bw,
        bh,
        step: 15,
        radius,
        h: Math.round(bh * 0.94 + bw * 0.42 + radius * 0.06 + 20),
      });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const target = React.useRef(start);
  const goTo = React.useCallback(
    (to: number) => {
      target.current = to;
      animate(pos, to, { duration: 0.9, ease });
      setTick((t) => t + 1);
    },
    [pos],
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

  const pxPerCard = geo.radius * Math.sin((geo.step * Math.PI) / 180);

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

  const style = { "--bw": `${geo.bw}px`, "--bh": `${geo.bh}px`, height: geo.h } as React.CSSProperties;

  return (
    <div ref={ref} className={cn("relative w-full overflow-hidden", className)}>
      <div className="relative mx-auto w-full max-w-[1600px]">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label="Previous banner"
          className="absolute left-3 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#C2F22E] hover:text-[#C2F22E] sm:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label="Next banner"
          className="absolute right-3 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-[#C2F22E] hover:text-[#C2F22E] sm:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Brand campaign banners"
          onKeyDown={onKeyDown}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
          onPointerLeave={() => setHold(false)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="relative mx-auto mt-4 w-full max-w-[1600px] cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing"
          style={style}
        >
          {items.map((item, i) => (
            <ArcBannerCard
              key={item.src}
              item={item}
              index={i}
              n={n}
              pos={pos}
              step={geo.step}
              radius={geo.radius}
            />
          ))}
        </div>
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
