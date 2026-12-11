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

function shuffleExcept(items: number[], avoid?: number) {
  const pool = [...items];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  if (avoid !== undefined && pool.length > 1 && pool[0] === avoid) {
    [pool[0], pool[pool.length - 1]] = [pool[pool.length - 1], pool[0]];
  }
  return pool;
}

/**
 * Disables the browser right-click menu, preloads emoji GIFs after mount for zero-lag response,
 * and shows a different cursor-following emoji GIF instantaneously on every right-click.
 */
export default function DisableContextMenu() {
  const [preloadReady, setPreloadReady] = useState(false);
  const trackerRef = useRef<HTMLDivElement | null>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const visibleRef = useRef(false);
  const activeIdxRef = useRef<number>(-1);
  const queueRef = useRef<number[]>([]);
  const lastIdxRef = useRef<number | undefined>(undefined);
  const lastTriggerAtRef = useRef<number>(0);
  const hideTimerRef = useRef<number | null>(null);

  const pickNextIndex = useCallback(() => {
    if (queueRef.current.length === 0) {
      queueRef.current = shuffleExcept(
        EMOJI_GIFS.map((_, idx) => idx),
        lastIdxRef.current
      );
    }
    const next = queueRef.current.shift() ?? 0;
    lastIdxRef.current = next;
    return next;
  }, []);

  const positionTracker = useCallback((x: number, y: number) => {
    const el = trackerRef.current;
    if (!el) return;
    const size = el.offsetWidth || 144;
    const maxX = Math.max(8, window.innerWidth - size - 12);
    const maxY = Math.max(8, window.innerHeight - size - 12);
    const clampedX = Math.min(maxX, Math.max(8, x + 14));
    const clampedY = Math.min(maxY, Math.max(8, y + 14));
    el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
  }, []);

  // Warm cache right after Hero mounts without delaying first paint
  useEffect(() => {
    const id = window.setTimeout(() => {
      setPreloadReady(true);
    }, 150);
    return () => window.clearTimeout(id);
  }, []);

  // Sync visibility if user right-clicked before preloadReady completed
  useEffect(() => {
    if (!preloadReady || !visibleRef.current || activeIdxRef.current < 0) return;
    const img = imgRefs.current[activeIdxRef.current];
    if (img) img.style.opacity = "1";
  }, [preloadReady]);

  useEffect(() => {
    const showIndex = (nextIdx: number) => {
      const tracker = trackerRef.current;
      if (!tracker) return;

      if (activeIdxRef.current >= 0 && activeIdxRef.current !== nextIdx) {
        const prevImg = imgRefs.current[activeIdxRef.current];
        if (prevImg) prevImg.style.opacity = "0";
      }

      const nextImg = imgRefs.current[nextIdx];
      if (nextImg) nextImg.style.opacity = "1";

      activeIdxRef.current = nextIdx;
      visibleRef.current = true;
      tracker.style.opacity = "1";
    };

    const triggerAt = (x: number, y: number) => {
      if (!preloadReady) setPreloadReady(true);
      positionTracker(x, y);
      showIndex(pickNextIndex());

      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
      hideTimerRef.current = window.setTimeout(() => {
        visibleRef.current = false;
        if (trackerRef.current) {
          trackerRef.current.style.opacity = "0";
        }
      }, 3200);
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      const now = performance.now();
      if (now - lastTriggerAtRef.current > 180) {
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
      if (visibleRef.current) {
        positionTracker(e.clientX, e.clientY);
      }
    };

    const onDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    document.addEventListener("contextmenu", onContextMenu, true);
    document.addEventListener("mousedown", onRightMouseDown, true);
    document.addEventListener("auxclick", onAuxClick, true);
    document.addEventListener("dragstart", onDragStart, true);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      document.removeEventListener("contextmenu", onContextMenu, true);
      document.removeEventListener("mousedown", onRightMouseDown, true);
      document.removeEventListener("auxclick", onAuxClick, true);
      document.removeEventListener("dragstart", onDragStart, true);
      window.removeEventListener("pointermove", onPointerMove);
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, [pickNextIndex, positionTracker, preloadReady]);

  return (
    <div
      ref={trackerRef}
      aria-hidden="true"
      style={{ opacity: 0, transition: "opacity 120ms ease-out" }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] grid h-28 w-28 select-none place-items-center will-change-transform sm:h-36 sm:w-36"
    >
      {preloadReady &&
        EMOJI_GIFS.map((src, idx) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            ref={(el) => {
              imgRefs.current[idx] = el;
            }}
            src={src}
            alt=""
            draggable={false}
            style={{ opacity: 0 }}
            className="col-start-1 row-start-1 max-h-full max-w-full rounded-2xl object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.6)]"
          />
        ))}
    </div>
  );
}
