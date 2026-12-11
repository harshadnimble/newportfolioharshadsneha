"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const EMOJI_GIFS = [
  "/emojis/alphams-alphams-gif.gif",
  "/emojis/cat-cat-meme.gif",
  "/emojis/cat-feeding.gif",
  "/emojis/celebration.gif",
  "/emojis/clapping-cat-cat-handshake.gif",
  "/emojis/funny-cat-laughing-cat.gif",
  "/emojis/giphy.gif",
  "/emojis/new-cat-meme-yappa-umm.gif",
];

function shuffleExcept(items: string[], avoid?: string) {
  const pool = [...items];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  if (avoid && pool.length > 1 && pool[0] === avoid) {
    [pool[0], pool[pool.length - 1]] = [pool[pool.length - 1], pool[0]];
  }
  return pool;
}

/** Disables the browser right-click menu and shows a cursor-following emoji GIF on every right-click. */
export default function DisableContextMenu() {
  const [activeGif, setActiveGif] = useState<{ src: string; id: number } | null>(null);
  const trackerRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const rafRef = useRef<number>(0);
  const hideTimerRef = useRef<number | null>(null);
  const queueRef = useRef<string[]>([]);
  const lastGifRef = useRef<string | undefined>(undefined);
  const lastTriggerAtRef = useRef<number>(0);
  const idCounterRef = useRef<number>(0);

  const pickNextGif = useCallback(() => {
    if (queueRef.current.length === 0) {
      queueRef.current = shuffleExcept(EMOJI_GIFS, lastGifRef.current);
    }
    const next = queueRef.current.shift() ?? EMOJI_GIFS[0];
    lastGifRef.current = next;
    return next;
  }, []);

  const positionTracker = useCallback((x: number, y: number) => {
    const el = trackerRef.current;
    if (!el) return;
    const width = el.offsetWidth || 144;
    const height = el.offsetHeight || 144;
    const maxX = Math.max(8, window.innerWidth - width - 12);
    const maxY = Math.max(8, window.innerHeight - height - 12);
    const clampedX = Math.min(maxX, Math.max(8, x + 16));
    const clampedY = Math.min(maxY, Math.max(8, y + 16));
    el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
  }, []);

  useEffect(() => {
    const triggerAt = (x: number, y: number) => {
      const src = pickNextGif();
      const id = ++idCounterRef.current;
      posRef.current = { x, y, targetX: x, targetY: y };
      setActiveGif({ src, id });

      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
      hideTimerRef.current = window.setTimeout(() => {
        setActiveGif(null);
      }, 3200);
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      const now = performance.now();
      if (now - lastTriggerAtRef.current > 220) {
        lastTriggerAtRef.current = now;
        triggerAt(e.clientX, e.clientY);
      }
    };

    const onRightMouseDown = (e: MouseEvent) => {
      if (e.button !== 2) return;
      e.preventDefault();
      e.stopPropagation();
      lastTriggerAtRef.current = performance.now();
      triggerAt(e.clientX, e.clientY);
    };

    const onAuxClick = (e: MouseEvent) => {
      if (e.button === 2) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;
    };

    document.addEventListener("contextmenu", onContextMenu, true);
    document.addEventListener("mousedown", onRightMouseDown, true);
    document.addEventListener("auxclick", onAuxClick, true);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      document.removeEventListener("contextmenu", onContextMenu, true);
      document.removeEventListener("mousedown", onRightMouseDown, true);
      document.removeEventListener("auxclick", onAuxClick, true);
      window.removeEventListener("pointermove", onPointerMove);
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, [pickNextGif]);

  useEffect(() => {
    if (!activeGif) return;
    positionTracker(posRef.current.targetX, posRef.current.targetY);

    const tick = () => {
      const state = posRef.current;
      state.x += (state.targetX - state.x) * 0.28;
      state.y += (state.targetY - state.y) * 0.28;
      positionTracker(state.x, state.y);
      rafRef.current = window.requestAnimationFrame(tick);
    };
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [activeGif, positionTracker]);

  if (!activeGif) return null;

  return (
    <div
      ref={trackerRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] select-none will-change-transform"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={activeGif.id}
        src={activeGif.src}
        alt=""
        draggable={false}
        className="h-auto max-h-36 w-28 rounded-2xl object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.6)] sm:max-h-40 sm:w-36"
      />
    </div>
  );
}
