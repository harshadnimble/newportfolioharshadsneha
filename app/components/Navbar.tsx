"use client";
import { useState } from "react";
import { profile } from "../lib/profile";

const leftLinks: { label: string; href: string; active?: boolean }[] = [
  { label: "Home", href: "#home", active: true },
  { label: "About", href: "#profile" },
  { label: "Services", href: "#services" },
];

const rightLinks: { label: string; href: string; active?: boolean }[] = [
  { label: "Certificates", href: "#certificates" },
  { label: "Work", href: "#selected-work" },
  { label: "Contact", href: "#portfolio-contact" },
];

const allLinks = [...leftLinks, ...rightLinks];

export default function Navbar({ baseHref = "" }: { baseHref?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const getHref = (href: string) => (href.startsWith("#") ? `${baseHref}${href}` : href);

  return (
    <header className="sticky top-3 z-50 px-3 sm:top-4 sm:px-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full border border-white/10 bg-[#0d0e0b]/95 py-2.5 pl-2 pr-2 text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:gap-4 sm:pl-3 sm:pr-5">
        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {leftLinks.map((link) =>
            link.active ? (
              <a
                key={link.label}
                href={getHref(link.href)}
                aria-current="page"
                className="rounded-full bg-lime px-5 py-2 text-base font-semibold text-ink transition-colors hover:bg-lime-dim"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={getHref(link.href)}
                className="px-3 py-2 text-base font-medium text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <a href={getHref("#home")} className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime text-ink">
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 16 L12 7 L18 16" />
            </svg>
          </span>
          <span className="max-w-[min(52vw,14rem)] truncate font-display text-sm font-bold tracking-tight sm:text-lg">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Secondary" className="hidden items-center gap-2 md:flex">
          {rightLinks.map((link) => (
            <a
              key={link.label}
              href={getHref(link.href)}
              className="px-3 py-2 text-base font-medium text-white/70 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="flex min-h-11 min-w-11 items-center justify-center text-white md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="mx-auto mt-2 flex max-w-5xl flex-col gap-1 rounded-3xl border border-white/10 bg-[#0d0e0b]/95 p-4 text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm md:hidden">
          {allLinks.map((link) => (
            <a
              key={link.label}
              href={getHref(link.href)}
              onClick={() => setMenuOpen(false)}
              className={
                link.active
                  ? "flex min-h-11 items-center rounded-full bg-lime px-4 text-sm font-semibold text-ink"
                  : "flex min-h-11 items-center px-4 text-sm font-medium text-white/70"
              }
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
