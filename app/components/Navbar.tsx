"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { profile } from "../lib/profile";

const leftLinks: { label: string; href: string }[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#profile" },
  { label: "Certificates", href: "#certificates" },
];

const rightLinks: { label: string; href: string }[] = [
  { label: "Work", href: "#selected-work" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "#portfolio-contact" },
];

const allLinks = [...leftLinks, ...rightLinks];
const sectionIds = allLinks
  .filter((link) => link.href.startsWith("#"))
  .map((link) => link.href.slice(1));

export default function Navbar({ baseHref = "" }: { baseHref?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(baseHref ? "/portfolio" : "#home");
  const getHref = (href: string) => (href.startsWith("#") ? `${baseHref}${href}` : href);

  useEffect(() => {
    if (baseHref) return;

    const sections = sectionIds
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((entry): entry is { id: string; el: HTMLElement } => entry.el !== null);

    if (sections.length === 0) return;

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const nearBottom = scrollY + window.innerHeight >= docHeight - 40;

      if (nearBottom) {
        const last = sections.reduce((lowest, item) =>
          item.el.getBoundingClientRect().top > lowest.el.getBoundingClientRect().top ? item : lowest
        );
        setActiveHref(`#${last.id}`);
        return;
      }

      if (scrollY < 40 && sections.some((s) => s.id === "home")) {
        setActiveHref("#home");
        return;
      }

      const probeLine = Math.max(120, window.innerHeight * 0.32);
      const ordered = [...sections].sort(
        (a, b) => a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top
      );

      let current = ordered[0];
      for (const section of ordered) {
        if (section.el.getBoundingClientRect().top <= probeLine) {
          current = section;
        }
      }

      setActiveHref(`#${current.id}`);
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [baseHref]);

  const linkClass = (active: boolean) =>
    active
      ? "rounded-full bg-lime px-5 py-2 text-base font-semibold text-ink transition-all duration-200 hover:bg-lime-dim"
      : "rounded-full px-3 py-2 text-base font-medium text-white/70 transition-all duration-200 hover:text-white";

  return (
    <header className="sticky top-3 z-50 px-3 sm:top-4 sm:px-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full border border-white/10 bg-[#0d0e0b]/95 py-2.5 pl-2 pr-2 text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:gap-4 sm:pl-3 sm:pr-5">
        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {leftLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.label}
                href={getHref(link.href)}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  if (!baseHref) setActiveHref(link.href);
                }}
                className={linkClass(isActive)}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <a
          href={getHref("#home")}
          onClick={() => {
            if (!baseHref) setActiveHref("#home");
          }}
          className="flex min-w-0 items-center gap-1.5 sm:gap-2"
        >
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
          {rightLinks.map((link) => {
            const isActive = activeHref === link.href;
            if (!link.href.startsWith("#")) {
              return (
                <Link
                  key={link.label}
                  href={getHref(link.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={linkClass(isActive)}
                >
                  {link.label}
                </Link>
              );
            }
            return (
              <a
                key={link.label}
                href={getHref(link.href)}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  if (!baseHref) setActiveHref(link.href);
                }}
                className={linkClass(isActive)}
              >
                {link.label}
              </a>
            );
          })}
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
          {allLinks.map((link) => {
            const isActive = activeHref === link.href;
            const mobileCls = isActive
              ? "flex min-h-11 items-center rounded-full bg-lime px-4 text-sm font-semibold text-ink transition-colors"
              : "flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-white/70 transition-colors hover:text-white";
            if (!link.href.startsWith("#")) {
              return (
                <Link
                  key={link.label}
                  href={getHref(link.href)}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={mobileCls}
                >
                  {link.label}
                </Link>
              );
            }
            return (
              <a
                key={link.label}
                href={getHref(link.href)}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  if (!baseHref) setActiveHref(link.href);
                  setMenuOpen(false);
                }}
                className={mobileCls}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
