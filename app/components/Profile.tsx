import Image from "next/image";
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

function ToolLogo({ tool }: { tool: ToolItem }) {
  if (tool.image) {
    return (
      <Image
        src={tool.image}
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 shrink-0 rounded-md object-contain"
      />
    );
  }

  const adobe = ADOBE_STYLES[tool.id];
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

  if (tool.id === "figma") {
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
  }

  return null;
}

export default function Profile() {
  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="relative px-5 pt-10 pb-4 text-white sm:px-8 sm:pt-14 sm:pb-6 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px] rounded-2xl border border-white/14 bg-[#141713]/92 p-5 shadow-2xl backdrop-blur-sm sm:p-7 md:p-8">
        <header className="flex items-center gap-3.5 border-b border-white/12 pb-5 sm:gap-4 sm:pb-6">
          <span className="grid h-12 min-w-16 place-items-center rounded-xl bg-lime px-4 font-display text-base font-bold text-black sm:h-14 sm:min-w-20 sm:text-lg">
            About
          </span>
          <div className="min-w-0">
            <h2 id="profile-heading" className="font-display text-xl font-bold sm:text-3xl">
              Harshad <span className="text-lime">Nimble</span>
            </h2>
            <p className="mt-1 text-xs text-white/70 sm:text-base">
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

            <div className="rounded-xl border border-white/10 bg-[#1b1f1a]/90 p-4 sm:p-5">
              <SectionLabel>Tools</SectionLabel>
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
                {tools.map((tool) =>
                  tool.isWordmark && tool.image ? (
                    <div
                      key={tool.id}
                      className="flex min-h-[2.875rem] items-center justify-center rounded-xl border border-white/12 bg-[#121411] px-3.5 py-2"
                    >
                      <Image
                        src={tool.image}
                        alt={tool.name}
                        width={129}
                        height={24}
                        className="h-5 w-auto object-contain"
                      />
                    </div>
                  ) : (
                    <div
                      key={tool.id}
                      className="flex min-h-[2.875rem] items-center gap-2.5 rounded-xl border border-white/12 bg-[#121411] px-3 py-2"
                    >
                      <ToolLogo tool={tool} />
                      <span className="truncate text-xs font-medium text-white/90 sm:text-sm">{tool.name}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#1b1f1a]/90 p-5">
              <SectionLabel>Interests</SectionLabel>
              <div className="flex flex-wrap gap-2">
                {interests.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 bg-[#121411] px-4 py-2 text-sm font-medium text-white/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact / Education / Certifications */}
          <div className="flex flex-col gap-4 md:col-span-5">
            <div className="rounded-xl border border-white/10 bg-[#1b1f1a]/90 p-5">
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
                    className="min-w-0 break-all underline underline-offset-4 transition-colors hover:text-lime"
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

            <div className="rounded-xl border border-white/10 bg-[#1b1f1a]/90 p-5">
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

            <div className="rounded-xl border border-white/10 bg-[#1b1f1a]/90 p-5">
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
