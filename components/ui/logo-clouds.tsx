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
      className="flex h-16 w-full shrink-0 cursor-default items-center justify-center rounded-2xl border border-white/15 bg-[radial-gradient(circle_at_50%_35%,rgba(176,186,162,0.58)_0%,rgba(118,126,108,0.48)_55%,rgba(68,74,62,0.46)_100%)] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_20px_rgba(0,0,0,0.28)] backdrop-blur-md transition-colors hover:border-lime/55 sm:h-[4.25rem] sm:w-36"
      title={logo.name}
    >
      {logo.icon}
    </motion.div>
  );
}

export default function LogoCloudSwap({
  logos = DEFAULT_LOGOS,
  title = <>Trusted by Founders and <span className="text-[#C2F22E]">Brands</span></>,
  subtitle = "Teams I've designed brand identity, UI/UX, and motion work for.",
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
      className={cn("w-full bg-transparent px-4 py-12 text-white sm:py-16", className)}
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-sm text-white/60">{subtitle}</p>
        )}
      </div>

      <div className="mx-auto mt-10 max-w-7xl sm:mt-12">
        <div className="hidden items-center justify-center gap-4 sm:flex sm:flex-wrap sm:gap-5 md:gap-6">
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

        <div className="grid grid-cols-2 place-items-stretch gap-3 sm:hidden">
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
