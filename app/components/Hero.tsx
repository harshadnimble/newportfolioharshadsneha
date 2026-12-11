"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

/**
 * Hero section with banner typography & tool stack on the left and the transparent
 * cursor-following 3D character sitting behind his stickered laptop on the right.
 */
export default function Hero() {
  const stageRef = useRef<HTMLElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);
  const leftIrisRef = useRef<SVGGElement | null>(null);
  const rightIrisRef = useRef<SVGGElement | null>(null);
  const leftLidRef = useRef<SVGRectElement | null>(null);
  const rightLidRef = useRef<SVGRectElement | null>(null);
  const smileWarmthRef = useRef<SVGEllipseElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const state = {
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
      approach: 0,
      targetApproach: 0,
      lastPointerMove: 0,
    };

    const clamp = (value: number, min: number, max: number) =>
      Math.min(max, Math.max(min, value));

    const handlePointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const faceCenterX =
        window.innerWidth >= 1024 ? rect.left + rect.width * 0.72 : rect.left + rect.width * 0.5;
      const faceCenterY = rect.top + rect.height * 0.34;

      const normX = clamp((e.clientX - faceCenterX) / (window.innerWidth * 0.45), -1, 1);
      const normY = clamp((e.clientY - faceCenterY) / (window.innerHeight * 0.45), -1, 1);

      state.targetX = normX;
      state.targetY = normY;
      state.lastPointerMove = performance.now();

      const dist = Math.hypot(e.clientX - faceCenterX, e.clientY - faceCenterY);
      const maxRadius = Math.max(240, rect.width * 0.32);
      state.targetApproach = clamp(1 - dist / maxRadius, 0, 1);
    };

    const handlePointerLeave = () => {
      state.targetApproach = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    let rafId = 0;
    let blinkTimeoutId = 0;
    let blinkAmount = 0;
    let blinkTarget = 0;

    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 2800;
      blinkTimeoutId = window.setTimeout(() => {
        blinkTarget = 1;
        window.setTimeout(() => {
          blinkTarget = 0;
          if (Math.random() < 0.24) {
            window.setTimeout(() => {
              blinkTarget = 1;
              window.setTimeout(() => {
                blinkTarget = 0;
              }, 115);
            }, 150);
          }
        }, 125);
        scheduleBlink();
      }, delay);
    };
    scheduleBlink();

    const startTime = performance.now();

    const animateFrame = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      const idle = now - state.lastPointerMove > 3500 || state.lastPointerMove === 0;

      if (idle) {
        const loop = elapsedSec * ((Math.PI * 2) / 6.8);
        state.targetX = Math.sin(loop) * 0.52 + Math.sin(loop * 2) * 0.14;
        state.targetY = Math.cos(loop * 0.85) * 0.28 + 0.06;
        state.targetApproach = 0.25 + 0.25 * Math.sin(loop * 0.5);
      }

      state.currentX += (state.targetX - state.currentX) * 0.12;
      state.currentY += (state.targetY - state.currentY) * 0.12;
      state.approach += (state.targetApproach - state.approach) * 0.08;

      const breath = Math.sin(elapsedSec * 1.45) * 0.004;
      const microBobY = Math.sin(elapsedSec * 1.45 - 0.5) * 2.0;
      const headRotY = state.currentX * 4.4;
      const headRotX = -state.currentY * 3.2 + state.approach * 0.8;
      const shiftX = state.currentX * 4.5;
      const shiftY = Math.min(0, state.currentY * 2.2 + microBobY);

      if (rigRef.current) {
        rigRef.current.style.transform = `perspective(1350px) translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) rotateX(${headRotX.toFixed(2)}deg) rotateY(${headRotY.toFixed(2)}deg) scale(${(1 + breath).toFixed(4)})`;
      }

      const irisDx = state.currentX * 5.6;
      const irisDy = state.currentY * 2.8;
      const irisTransform = `translate(${irisDx.toFixed(2)} ${irisDy.toFixed(2)})`;
      if (leftIrisRef.current) leftIrisRef.current.setAttribute("transform", irisTransform);
      if (rightIrisRef.current) rightIrisRef.current.setAttribute("transform", irisTransform);

      const blinkSpeed = blinkTarget > blinkAmount ? 0.42 : 0.28;
      blinkAmount += (blinkTarget - blinkAmount) * blinkSpeed;
      if (leftLidRef.current) {
        leftLidRef.current.setAttribute("height", (blinkAmount * 18).toFixed(2));
      }
      if (rightLidRef.current) {
        rightLidRef.current.setAttribute("height", (blinkAmount * 18).toFixed(2));
      }

      if (smileWarmthRef.current) {
        smileWarmthRef.current.setAttribute("opacity", (state.approach * 0.22).toFixed(3));
      }

      rafId = window.requestAnimationFrame(animateFrame);
    };

    rafId = window.requestAnimationFrame(animateFrame);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(blinkTimeoutId);
    };
  }, []);

  return (
    <section
      ref={stageRef}
      id="home"
      aria-label="Harshad Nimble — Designer: Motion, Graphics, Branding"
      data-enter
      className="relative isolate w-full overflow-hidden bg-transparent text-white"
    >
      {/* Subtle emerald-lime glow behind the character on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(52%_65%_at_72%_54%,rgba(194,242,46,0.22)_0%,rgba(194,242,46,0.06)_44%,transparent_74%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-3 px-4 pt-5 sm:gap-6 sm:px-8 sm:pt-14 lg:min-h-[640px] lg:grid-cols-[0.86fr_1.14fr] lg:gap-4 lg:px-12 lg:pt-6 xl:min-h-[720px]">
        {/* Left Column: Banner Typography & Script Tagline */}
        <div className="relative z-10 flex flex-col justify-center pb-1 lg:pb-10">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="font-display text-[10px] font-semibold uppercase tracking-[0.38em] text-white/95 sm:text-sm sm:tracking-[0.44em]">
              Designer
            </span>
            <span className="h-px w-16 bg-white/55 sm:w-44" aria-hidden="true" />
          </div>

          <h1 className="mt-2 font-display font-black uppercase leading-[0.88] tracking-tight sm:mt-3.5">
            <span className="block text-[clamp(2.2rem,9vw,6.1rem)] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
              Harshad
            </span>
            <span className="block text-[clamp(2.2rem,9vw,6.1rem)] text-[#C2F22E] drop-shadow-[0_4px_28px_rgba(194,242,46,0.25)]">
              Nimble
            </span>
          </h1>

          <p className="mt-2.5 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-white/85 sm:mt-4 sm:text-sm sm:tracking-[0.36em]">
            Motion &nbsp;•&nbsp; Graphics &nbsp;•&nbsp; Branding
          </p>

          {/* Redesigned Creative Manifesto Pill & Hero Actions */}
          <div className="mt-4 flex flex-col items-start gap-3.5 sm:mt-9 sm:gap-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#C2F22E]/35 bg-[#121610]/85 px-3 py-1.5 shadow-[0_0_28px_rgba(194,242,46,0.12)] backdrop-blur-md sm:gap-4 sm:rounded-2xl sm:px-5 sm:py-3">
              <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold tracking-wide text-white sm:gap-2 sm:text-base">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C2F22E]" aria-hidden="true" />
                Design
              </span>
              <span className="h-3 w-px bg-white/15 sm:h-3.5" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold tracking-wide text-white sm:gap-2 sm:text-base">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C2F22E]" aria-hidden="true" />
                Create
              </span>
              <span className="h-3 w-px bg-white/15 sm:h-3.5" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wide text-[#C2F22E] sm:gap-2 sm:text-base">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C2F22E] shadow-[0_0_8px_rgba(194,242,46,0.9)]" aria-hidden="true" />
                Inspire
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C2F22E] px-4 py-2 text-xs font-bold text-[#111210] shadow-[0_0_26px_rgba(194,242,46,0.38)] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#b8e632] sm:gap-2 sm:px-7 sm:py-3.5 sm:text-base"
              >
                View Portfolio <span aria-hidden="true">→</span>
              </Link>
              <a
                href="#portfolio-contact"
                className="inline-flex items-center rounded-full border border-white/25 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 hover:border-[#C2F22E] hover:text-[#C2F22E] sm:px-7 sm:py-3.5 sm:text-base"
              >
                Let&apos;s Talk
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Enlarged Interactive Cursor-Following 3D Character */}
        <div className="relative z-10 flex items-end justify-center self-end lg:justify-end">
          <div
            ref={rigRef}
            style={{ transformOrigin: "center 84%" }}
            className="relative aspect-[980/1024] w-full max-w-[280px] will-change-transform sm:max-w-[460px] lg:max-w-[680px] xl:max-w-[740px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-character.png"
              alt="Harshad Nimble sitting behind his laptop"
              width={980}
              height={1024}
              draggable={false}
              className="block h-full w-full select-none object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
            />

            {/* Animated Cursor-Tracking Eyes & Blinking Lids */}
            <svg
              viewBox="0 0 980 1024"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <clipPath id="hero-left-eye-clip">
                  <path d="M432 204 Q441 195.5 451 195.5 Q461 195.5 468 202.5 Q461 209.5 451 209.5 Q440 209.5 432 204 Z" />
                </clipPath>
                <clipPath id="hero-right-eye-clip">
                  <path d="M535 208 Q543 199.5 553 199.5 Q563 199.5 570 206.5 Q563 214 553 214 Q543 214 535 208 Z" />
                </clipPath>

                <linearGradient id="sclera-grad-left" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#947472" />
                  <stop offset="28%" stopColor="#e6dce4" />
                  <stop offset="78%" stopColor="#efe7ec" />
                  <stop offset="100%" stopColor="#bfa4a6" />
                </linearGradient>
                <linearGradient id="sclera-grad-right" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#856561" />
                  <stop offset="28%" stopColor="#e5dad9" />
                  <stop offset="78%" stopColor="#efe6e5" />
                  <stop offset="100%" stopColor="#ba9b98" />
                </linearGradient>
                <radialGradient id="iris-grad" cx="50%" cy="46%" r="54%">
                  <stop offset="0%" stopColor="#120705" />
                  <stop offset="46%" stopColor="#3c1b10" />
                  <stop offset="76%" stopColor="#5c2e1c" />
                  <stop offset="100%" stopColor="#1b0b07" />
                </radialGradient>
                <radialGradient id="smile-warmth-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffd7b5" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#ffd7b5" stopOpacity="0" />
                </radialGradient>
              </defs>

              <ellipse
                ref={smileWarmthRef}
                cx="502"
                cy="255"
                rx="72"
                ry="58"
                fill="url(#smile-warmth-grad)"
                opacity="0"
              />

              {/* Viewer's Left Eye */}
              <g clipPath="url(#hero-left-eye-clip)">
                <rect x="430" y="194" width="42" height="18" fill="url(#sclera-grad-left)" />
                <g ref={leftIrisRef}>
                  <circle cx="451" cy="202.5" r="8.6" fill="url(#iris-grad)" />
                  <circle cx="451" cy="202.5" r="4.1" fill="#070404" />
                  <circle cx="453.6" cy="200.2" r="1.8" fill="#ffffff" opacity="0.92" />
                  <circle cx="448.6" cy="204.5" r="0.8" fill="#ffffff" opacity="0.55" />
                </g>
                <path
                  d="M431 196.5 Q451 194 469 201"
                  fill="none"
                  stroke="#2a110b"
                  strokeWidth="2.1"
                  opacity="0.7"
                />
                <rect ref={leftLidRef} x="430" y="194" width="42" height="0" fill="#a45e54" />
              </g>

              {/* Viewer's Right Eye */}
              <g clipPath="url(#hero-right-eye-clip)">
                <rect x="533" y="198" width="42" height="18" fill="url(#sclera-grad-right)" />
                <g ref={rightIrisRef}>
                  <circle cx="553" cy="206.8" r="8.4" fill="url(#iris-grad)" />
                  <circle cx="553" cy="206.8" r="4.0" fill="#070404" />
                  <circle cx="555.6" cy="204.5" r="1.8" fill="#ffffff" opacity="0.92" />
                  <circle cx="550.6" cy="208.8" r="0.8" fill="#ffffff" opacity="0.55" />
                </g>
                <path
                  d="M534 200.5 Q553 198 571 205"
                  fill="none"
                  stroke="#2a110b"
                  strokeWidth="2.1"
                  opacity="0.7"
                />
                <rect ref={rightLidRef} x="533" y="198" width="42" height="0" fill="#91432f" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#C2F22E]/25 via-[#C2F22E] to-[#C2F22E]/25 shadow-[0_0_16px_rgba(194,242,46,0.7)]"
      />
    </section>
  );
}
