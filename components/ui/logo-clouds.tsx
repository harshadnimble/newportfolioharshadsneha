"use client";
import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { LOGOS } from "@/components/ui/logo-clouds-utils/logos";

export type LogoEntry = {
  icon: React.ReactNode;
  name?: string;
  id?: string;
};

export type LogoCloudSwapProps = {
  logos?: LogoEntry[];
  title?: React.ReactNode;
  subtitle?: string;
  interval?: number;
  stagger?: number;
  className?: string;
};

const WIPE_DURATION = 0.75;
const WIPE_TIMES = [0, 0.45, 1];

const DEFAULT_LOGOS: LogoEntry[] = LOGOS.map((l) => ({
  icon: (
    <img
      src={l.src}
      alt=""
      className="max-h-full max-w-full object-contain"
    />
  ),
  name: l.name,
  id: l.name,
}));

function LogoItem({
  logo,
  index,
  isWaving,
  stagger,
  totalCount,
  onDone,
}: {
  logo: LogoEntry;
  index: number;
  isWaving: boolean;
  stagger: number;
  totalCount: number;
  onDone: () => void;
}) {
  return (
    <motion.div
      aria-label={logo.name ?? "Logo"}
      animate={
        isWaving
          ? {
              scale: [1, 0.97, 1],
              opacity: [1, 0.78, 1],
            }
          : {
              scale: 1,
              opacity: 1,
            }
      }
      transition={
        isWaving
          ? {
              duration: WIPE_DURATION,
              times: WIPE_TIMES,
              ease: "easeInOut",
              delay: index * stagger,
            }
          : {
              duration: 0.25,
              ease: "easeOut",
            }
      }
      onAnimationComplete={() => {
        if (isWaving && index === totalCount - 1) onDone();
      }}
      whileHover={{
        scale: 1.04,
        opacity: 1,
        transition: { type: "spring", stiffness: 340, damping: 24 },
      }}
      className="group relative flex h-12 w-full shrink-0 cursor-default items-center justify-center overflow-hidden rounded-xl border border-white/12 bg-gradient-to-b from-[#20231e]/95 via-[#181a16]/95 to-[#121411]/95 px-2 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-md transition-colors hover:border-[#C2F22E]/45 sm:h-[5.25rem] sm:rounded-2xl sm:px-4 sm:py-3"
      title={logo.name}
    >
      {/* Gentle soft center luminance so both light & dark brand logos remain clear */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_75%_at_50%_50%,rgba(168,175,162,0.4)_0%,rgba(88,94,82,0.18)_62%,transparent_100%)]"
      />
      <span className="relative z-10 flex h-full w-full items-center justify-center">
        {logo.icon}
      </span>
    </motion.div>
  );
}

export default function LogoCloudSwap({
  logos = DEFAULT_LOGOS,
  title = (
    <>
      Trusted by Brands. <span className="text-[#C2F22E]">Driven by Creativity.</span>
    </>
  ),
  subtitle = "From emerging startups to established global brands, I've collaborated with businesses across industries to create impactful brand identities, engaging digital experiences, and compelling visual stories.",
  interval = 3200,
  stagger = 0.11,
  className,
}: LogoCloudSwapProps) {
  const [waving, setWaving] = React.useState(false);

  React.useEffect(() => {
    const id = setInterval(() => setWaving(true), interval);
    return () => clearInterval(id);
  }, [interval]);

  return (
    <section
      className={cn("relative w-full bg-transparent px-3.5 py-8 text-white sm:px-8 sm:py-20 lg:px-12", className)}
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-[#C2F22E]/35 bg-[#C2F22E]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2F22E] sm:px-4 sm:py-1.5 sm:text-[11px]">
          Clients &amp; Brand Partners
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:mt-5 sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-xs text-white/60 sm:mt-3 sm:text-base">{subtitle}</p>
        )}
        <p className="mt-2.5 text-[11px] font-semibold tracking-wide text-[#C2F22E]/90 sm:mt-4 sm:text-sm">
          50+ Brands <span className="mx-1.5 text-white/35">|</span> Multiple Industries <span className="mx-1.5 text-white/35">|</span> 8+ Years of Creative Experience
        </p>
      </div>

      <div className="mx-auto mt-6 max-w-[1400px] sm:mt-12">
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-4 sm:gap-3.5 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 xl:gap-4">
          {logos.map((logo, i) => (
            <LogoItem
              key={logo.id ?? i}
              logo={logo}
              index={i}
              isWaving={waving}
              stagger={stagger}
              totalCount={logos.length}
              onDone={() => setWaving(false)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
