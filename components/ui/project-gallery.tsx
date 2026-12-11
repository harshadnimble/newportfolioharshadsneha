"use client"

import * as React from "react"

export interface ProjectGalleryItem {
  src: string
  alt: string
  kind?: "image" | "video"
}

export interface ProjectGalleryProps {
  items: ProjectGalleryItem[]
  className?: string
}

/**
 * An editorial, masonry-style gallery for a project's assets: natural aspect
 * ratios packed Pinterest-style instead of a uniform letterboxed grid, with a
 * hover zoom, a number/total caption, and a staggered reveal on scroll.
 */
export function ProjectGallery({ items, className }: ProjectGalleryProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const videoRefs = React.useRef<Record<number, HTMLVideoElement | null>>({})
  const hoveredVideoRef = React.useRef<number | null>(null)
  const [active, setActive] = React.useState<number | null>(null)
  // only images open the lightbox; videos autoplay muted in a continuous loop without controls
  const imageIndexes = React.useMemo(() => items.map((it, i) => (it.kind === "video" ? -1 : i)).filter((i) => i >= 0), [items])

  const syncVideoAudio = React.useCallback((targetIndex: number | null) => {
    for (const [key, video] of Object.entries(videoRefs.current)) {
      if (!video) continue
      const idx = Number(key)
      if (idx === targetIndex) {
        video.muted = false
        video.volume = 1
        void video.play().catch(() => {
          // If browser blocks unmuted playback before first user gesture, keep looping muted
          video.muted = true
          void video.play().catch(() => {})
        })
      } else {
        video.muted = true
        if (video.paused) void video.play().catch(() => {})
      }
    }
  }, [])

  const step = React.useCallback(
    (dir: 1 | -1) => {
      setActive((current) => {
        if (current === null) return current
        const pos = imageIndexes.indexOf(current)
        if (pos < 0) return current
        const next = (pos + dir + imageIndexes.length) % imageIndexes.length
        return imageIndexes[next]
      })
    },
    [imageIndexes],
  )

  React.useEffect(() => {
    if (active === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null)
      else if (e.key === "ArrowRight") step(1)
      else if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [active, step])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const figures = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"))
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) {
      figures.forEach((f) => f.setAttribute("data-visible", "true"))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true")
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    )
    figures.forEach((f) => io.observe(f))
    return () => io.disconnect()
  }, [items])

  React.useEffect(() => {
    syncVideoAudio(null)
  }, [items, syncVideoAudio])

  React.useEffect(() => {
    if (active !== null) {
      hoveredVideoRef.current = null
      syncVideoAudio(null)
    }
  }, [active, syncVideoAudio])

  return (
    <div ref={rootRef} className={"columns-2 gap-3 sm:columns-3 sm:gap-5 lg:columns-4" + (className ? " " + className : "")}>
      {items.map((item, index) => (
        <figure
          key={item.src}
          data-reveal=""
          style={{ transitionDelay: (index % 9) * 55 + "ms" }}
          onMouseEnter={
            item.kind === "video"
              ? () => {
                  hoveredVideoRef.current = index
                  syncVideoAudio(index)
                }
              : undefined
          }
          onMouseLeave={
            item.kind === "video"
              ? () => {
                  if (hoveredVideoRef.current === index) {
                    hoveredVideoRef.current = null
                    syncVideoAudio(null)
                  }
                }
              : undefined
          }
          onClick={
            item.kind === "video"
              ? () => {
                  hoveredVideoRef.current = index
                  syncVideoAudio(index)
                }
              : undefined
          }
          className="group relative mb-3 break-inside-avoid overflow-hidden rounded-2xl bg-[#ecebed] opacity-0 translate-y-6 shadow-[0_20px_45px_-26px_rgba(0,0,0,0.65)] transition-[opacity,transform] duration-700 ease-out data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 sm:mb-5 sm:rounded-3xl"
        >
          {item.kind === "video" ? (
            <video
              aria-label={item.alt}
              className="pointer-events-none block w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
              onContextMenu={(e) => e.preventDefault()}
              ref={(el) => {
                videoRefs.current[index] = el
              }}
            >
              <source src={item.src} type="video/mp4" />
            </video>
          ) : (
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Open ${item.alt}`}
              className="block w-full cursor-zoom-in"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="block w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                loading="lazy"
              />
            </button>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 via-black/10 to-transparent px-4 pb-3 pt-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
              {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </div>
        </figure>
      ))}

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[active].alt}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-10"
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
          >
            <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {imageIndexes.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  step(-1)
                }}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
              >
                <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  step(1)
                }}
                aria-label="Next image"
                className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
              >
                <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </>
          )}

          <figure className="max-h-full max-w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={items[active].src}
              alt={items[active].alt}
              className="max-h-[85vh] max-w-[92vw] rounded-lg object-contain shadow-2xl sm:max-h-[90vh]"
            />
            <figcaption className="mt-3 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              {String(imageIndexes.indexOf(active) + 1).padStart(2, "0")} / {String(imageIndexes.length).padStart(2, "0")}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  )
}
