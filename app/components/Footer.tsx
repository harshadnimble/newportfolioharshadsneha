import { profile } from "../lib/profile";

export default function Footer() {
  return (
    <footer className="relative text-lime/80 pt-12 pb-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-black/20" />
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#home" className="font-display text-xl font-bold text-lime">
          {profile.name}
        </a>

        <div className="flex gap-6 text-sm">
          <a href={profile.behance} target="_blank" rel="noreferrer" className="hover:text-lime transition-colors">
            Behance
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-lime transition-colors">
            LinkedIn
          </a>
        </div>

        <p className="text-sm text-lime/50">
          © 2026 {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
