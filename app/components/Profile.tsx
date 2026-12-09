import { Briefcase, Link2, MapPin } from "lucide-react";
import { certifications, education, interests, profile, tools, type ToolItem } from "../lib/profile";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.2em] text-lime">
      {children}
    </p>
  );
}

const ADOBE_STYLES: Partial<Record<ToolItem["id"], { label: string; bg: string; fg: string }>> = {
  photoshop: { label: "Ps", bg: "#001E36", fg: "#31A8FF" },
  illustrator: { label: "Ai", bg: "#330000", fg: "#FF9A00" },
  indesign: { label: "Id", bg: "#49021F", fg: "#FF3366" },
  xd: { label: "Xd", bg: "#470137", fg: "#FF61F6" },
};

function ToolLogo({ id }: { id: ToolItem["id"] }) {
  const adobe = ADOBE_STYLES[id];
  if (adobe) {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill={adobe.bg} />
        <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="6.25" fill="none" stroke={adobe.fg} strokeOpacity="0.35" strokeWidth="1.5" />
        <text
          x="16"
          y="20.5"
          textAnchor="middle"
          fill={adobe.fg}
          fontSize="13"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="-0.5"
        >
          {adobe.label}
        </text>
      </svg>
    );
  }

  switch (id) {
    case "figma":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#1E1E1E" />
          <g transform="translate(9 5.5) scale(0.58)">
            <path d="M12 12a6 6 0 1 1 0-12h6v12h-6Z" fill="#F24E1E" />
            <path d="M18 0h6a6 6 0 1 1 0 12h-6V0Z" fill="#FF7262" />
            <path d="M24 18a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" fill="#1ABCFE" />
            <path d="M6 18a6 6 0 0 1 6-6h6v12h-6a6 6 0 0 1-6-6Z" fill="#A259FF" />
            <path d="M6 30a6 6 0 0 1 6-6h6v6a6 6 0 1 1-12 0Z" fill="#0ACF83" />
          </g>
        </svg>
      );

    case "antigravity":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="tool-ag-grad" x1="5" y1="25" x2="27" y2="7" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3186FF" />
              <stop offset="40%" stopColor="#00B95C" />
              <stop offset="72%" stopColor="#FBBC04" />
              <stop offset="100%" stopColor="#FC413D" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="7" fill="#14161A" />
          <path
            d="M8.5 23.5C11.2 15.8 13.6 8.5 16 8.5C18.4 8.5 20.8 15.8 23.5 23.5C21.2 21.8 18.8 19.8 16 19.8C13.2 19.8 10.8 21.8 8.5 23.5Z"
            fill="url(#tool-ag-grad)"
          />
        </svg>
      );

    case "stitch":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="tool-stitch-grad" x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="55%" stopColor="#34A853" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="7" fill="#141820" />
          <path
            d="M11.5 11.5L20.5 20.5M14.5 9L23 17.5C24.4 18.9 24.4 21.1 23 22.5C21.6 23.9 19.4 23.9 18 22.5L9.5 14C8.1 12.6 8.1 10.4 9.5 9C10.9 7.6 13.1 7.6 14.5 9Z"
            stroke="url(#tool-stitch-grad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="22.5" cy="9.5" r="2" fill="#4285F4" />
          <circle cx="9.5" cy="22.5" r="2" fill="#34A853" />
        </svg>
      );

    case "google-ai-studio":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="tool-ais-top" x1="7" y1="9" x2="25" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00B95C" />
              <stop offset="100%" stopColor="#3186FF" />
            </linearGradient>
            <linearGradient id="tool-ais-bot" x1="7" y1="18" x2="25" y2="23" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3186FF" />
              <stop offset="55%" stopColor="#FBBC05" />
              <stop offset="100%" stopColor="#FC413D" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="7" fill="#15171C" />
          <rect x="8" y="9" width="16" height="5.2" rx="2.6" transform="rotate(-14 16 11.6)" fill="url(#tool-ais-top)" />
          <rect x="8" y="17.8" width="16" height="5.2" rx="2.6" transform="rotate(-14 16 20.4)" fill="url(#tool-ais-bot)" />
        </svg>
      );
  }
}

export default function Profile() {
  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="relative px-5 pt-10 pb-0 text-white sm:px-8 md:px-10 md:pt-16"
    >
      <div className="mx-auto max-w-6xl rounded-2xl border border-white/25 bg-[#191919] p-5 shadow-2xl sm:p-7 md:p-8">
        <header className="flex items-center gap-4 border-b border-white/20 pb-6">
          <span className="grid h-14 min-w-20 place-items-center rounded-xl bg-lime px-4 font-display text-lg font-bold text-black">
            About
          </span>
          <div>
            <h2 id="profile-heading" className="font-display text-2xl font-bold sm:text-3xl">
              Harshad <span className="text-lime">Nimble</span>
            </h2>
            <p className="mt-1 text-sm text-white/70 sm:text-base">
              {profile.role} · {profile.company}
            </p>
          </div>
        </header>

        <div className="grid gap-6 pt-6 md:grid-cols-12 md:gap-8">
          {/* Bio, Tools & Interests */}
          <div className="flex flex-col gap-5 md:col-span-7">
            <p className="max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              {profile.bio}
            </p>

            <div className="rounded-xl bg-[#252525] p-5">
              <SectionLabel>Tools</SectionLabel>
              <div className="flex flex-wrap gap-2.5">
                {tools.map((tool) => (
                  <div
                    key={tool.id}
                    className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#191919] px-3 py-2"
                  >
                    <ToolLogo id={tool.id} />
                    <span className="text-sm font-medium text-white/90">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#252525] p-5">
              <SectionLabel>Interests</SectionLabel>
              <div className="flex flex-wrap gap-2">
                {interests.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-[#191919] px-4 py-2 text-sm font-medium text-white/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact / Education / Certifications */}
          <div className="flex flex-col gap-4 md:col-span-5">
            <div className="rounded-xl bg-[#252525] p-5">
              <SectionLabel>Contact</SectionLabel>
              <ul className="space-y-3 text-sm text-white/85">
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-lime" aria-hidden />
                  <span>{profile.location}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Link2 className="h-4 w-4 shrink-0 text-lime" aria-hidden />
                  <a
                    href={profile.behance}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 transition-colors hover:text-lime"
                  >
                    behance.net/harshadnimble
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Briefcase className="h-4 w-4 shrink-0 text-lime" aria-hidden />
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 transition-colors hover:text-lime"
                  >
                    LinkedIn Profile
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-xl bg-[#252525] p-5">
              <SectionLabel>Education</SectionLabel>
              <ul className="space-y-4">
                {education.map((item) => (
                  <li key={item.school}>
                    <p className="font-display text-sm font-bold text-white">{item.school}</p>
                    <p className="mt-0.5 text-sm text-white/65">{item.location}</p>
                    <p className="text-sm text-white/65">{item.period}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#252525] p-5">
              <SectionLabel>Certifications</SectionLabel>
              <ul className="space-y-3">
                {certifications.map((item) => (
                  <li key={item.name} className="text-sm">
                    <span className="font-semibold text-white">{item.name}</span>
                    <span className="text-white/65"> — {item.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
