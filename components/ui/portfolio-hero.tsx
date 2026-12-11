"use client";

import Image from "next/image";
import { motion } from "motion/react";

export interface PortfolioHeroProps {
  eyebrow?: string;
  countLabel: string;
  disciplines?: string;
  portraitSrc: string;
  portraitAlt: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export default function PortfolioHero({
  eyebrow = "Portfolio · Harshad Nimble",
  countLabel,
  disciplines = "Motion · UI/UX · Branding",
  portraitSrc,
  portraitAlt,
}: PortfolioHeroProps) {
  return (
    <section
      aria-label="Harshad Nimble Selected Work"
      className="relative px-3.5 pb-4 pt-5 text-white sm:px-8 sm:pb-12 sm:pt-14 lg:px-12 lg:pt-16"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-[1.16fr_0.84fr] items-center gap-3 sm:gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        {/* Left Stacked Typography Column (same side-by-side layout on mobile & desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="min-w-0 text-left"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C2F22E]/45 bg-[#C2F22E]/10 px-2.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-[#C2F22E] shadow-[0_0_24px_rgba(194,242,46,0.16)] sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.16em]">
            <span className="h-1 w-1 rounded-full bg-[#C2F22E] shadow-[0_0_8px_#C2F22E] sm:h-1.5 sm:w-1.5" aria-hidden="true" />
            {eyebrow}
          </span>

          <h1 className="mt-2.5 font-display text-[clamp(1.45rem,6.8vw,5.75rem)] font-black uppercase leading-[0.94] tracking-[-0.03em] text-white sm:mt-6">
            <span className="block bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent">
              Harshad
            </span>
            <span className="block bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent">
              Nimble
            </span>
            <span className="block bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent">
              Selected
            </span>
            <span className="block text-[#C2F22E]">Work</span>
          </h1>

          <div className="mt-2.5 flex flex-wrap items-center justify-start gap-1.5 sm:mt-8 sm:gap-3">
            <span className="inline-flex items-center rounded-full border border-white/18 bg-white/[0.04] px-2.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] text-white/90 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.14em]">
              {countLabel}
            </span>
            {disciplines && (
              <span className="text-[8px] font-medium uppercase tracking-[0.1em] text-white/55 sm:text-[11px] sm:tracking-[0.16em]">
                · {disciplines}
              </span>
            )}
          </div>
        </motion.div>

        {/* Right HUD Studio Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE, delay: 0.08 }}
          className="flex justify-end"
        >
          <div className="relative flex aspect-square w-full max-w-[165px] items-center justify-center overflow-hidden rounded-2xl border border-white/16 bg-[#141713]/90 p-2.5 shadow-[0_24px_64px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:max-w-[320px] sm:rounded-3xl sm:p-6 lg:max-w-[390px]">
            {/* Diagonal orbit & corner reticles */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 320"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <line x1="34" y1="286" x2="286" y2="34" stroke="#C2F22E" strokeOpacity="0.48" strokeWidth="1.2" />
              <circle cx="52" cy="268" r="3" fill="#C2F22E" />
              <circle cx="268" cy="52" r="3" fill="#C2F22E" />
              <circle cx="284" cy="36" r="7" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
              <line x1="284" y1="25" x2="284" y2="47" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
              <line x1="273" y1="36" x2="295" y2="36" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
              <circle cx="36" cy="284" r="6" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
              <line x1="36" y1="274" x2="36" y2="294" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
              <line x1="26" y1="284" x2="46" y2="284" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1" />
            </svg>

            {/* Top-left role readout */}
            <span className="absolute left-2.5 top-2 text-[5.5px] font-semibold uppercase leading-tight tracking-[0.1em] text-white/58 sm:left-6 sm:top-5 sm:text-[10px] sm:leading-snug sm:tracking-[0.14em]">
              Creative Director ·
              <br />
              Motion Designer
            </span>

            {/* Glowing Circular Portrait */}
            <div className="relative z-10 aspect-square w-[72%] overflow-hidden rounded-full border-2 border-[#C2F22E] bg-[#10120f] shadow-[0_0_24px_rgba(194,242,46,0.42),inset_0_0_14px_rgba(194,242,46,0.18)] sm:border-[2.5px] sm:shadow-[0_0_32px_rgba(194,242,46,0.42),inset_0_0_18px_rgba(194,242,46,0.18)]">
              <Image
                src={portraitSrc}
                alt={portraitAlt}
                fill
                preload
                sizes="(max-width: 640px) 130px, 280px"
                className="object-cover"
              />
            </div>

            {/* Bottom-right audio/motion equalizer bars */}
            <svg
              aria-hidden="true"
              viewBox="0 0 68 24"
              className="pointer-events-none absolute bottom-2 right-2.5 h-3 w-9 sm:bottom-5 sm:right-6 sm:h-5 sm:w-16"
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
        </motion.div>
      </div>
    </section>
  );
}
