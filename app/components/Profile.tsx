import Image from "next/image";
import { Briefcase, Link2, MapPin } from "lucide-react";
import { certifications, education, interests, profile, tools } from "../lib/profile";
import ToolLogo from "./ToolLogo";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-lime sm:mb-3 sm:text-xs">
      {children}
    </p>
  );
}

export default function Profile() {
  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="relative px-3.5 pt-6 pb-3 text-white sm:px-8 sm:pt-14 sm:pb-6 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px] rounded-2xl border border-white/14 bg-[#141713]/92 p-3.5 shadow-2xl backdrop-blur-sm sm:p-7 md:p-8">
        <header className="flex items-center gap-3 border-b border-white/12 pb-3.5 sm:gap-4 sm:pb-6">
          <span className="grid h-9 min-w-12 place-items-center rounded-xl bg-lime px-3 font-display text-xs font-bold text-black sm:h-14 sm:min-w-20 sm:px-4 sm:text-lg">
            About
          </span>
          <div className="min-w-0">
            <h2 id="profile-heading" className="font-display text-lg font-bold sm:text-3xl">
              Harshad <span className="text-lime">Nimble</span>
            </h2>
            <p className="mt-0.5 text-[11px] text-white/70 sm:mt-1 sm:text-base">
              {profile.role} · {profile.company}
            </p>
          </div>
        </header>

        <div className="grid gap-3.5 pt-3.5 sm:gap-6 sm:pt-6 md:grid-cols-12 md:gap-8">
          {/* Bio, Tools & Interests */}
          <div className="flex flex-col gap-3 sm:gap-5 md:col-span-7">
            <p className="max-w-2xl text-xs leading-relaxed text-white/75 sm:text-base">
              {profile.bio}
            </p>

            <div className="rounded-xl border border-white/10 bg-[#1b1f1a]/90 p-3 sm:p-5">
              <SectionLabel>Tools</SectionLabel>
              <div className="flex flex-wrap gap-1.5 sm:gap-2.5">
                {tools.map((tool) =>
                  tool.isWordmark && tool.image ? (
                    <div
                      key={tool.id}
                      className="flex min-h-8 items-center justify-center rounded-lg border border-white/12 bg-[#121411] px-2.5 py-1 sm:min-h-[2.875rem] sm:rounded-xl sm:px-3.5 sm:py-2"
                    >
                      <Image
                        src={tool.image}
                        alt={tool.name}
                        width={129}
                        height={24}
                        className="h-3.5 w-auto object-contain sm:h-5"
                      />
                    </div>
                  ) : (
                    <div
                      key={tool.id}
                      className="flex min-h-8 items-center gap-1.5 rounded-lg border border-white/12 bg-[#121411] px-2 py-1 sm:min-h-[2.875rem] sm:gap-2.5 sm:rounded-xl sm:px-3 sm:py-2"
                    >
                      <ToolLogo tool={tool} />
                      <span className="truncate text-[11px] font-medium text-white/90 sm:text-sm">{tool.name}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#1b1f1a]/90 p-3 sm:p-5">
              <SectionLabel>Interests</SectionLabel>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {interests.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 bg-[#121411] px-2.5 py-1 text-[11px] font-medium text-white/85 sm:px-4 sm:py-2 sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact / Education / Certifications */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:col-span-5 md:flex md:flex-col">
            <div className="rounded-xl border border-white/10 bg-[#1b1f1a]/90 p-3 sm:p-5">
              <SectionLabel>Contact</SectionLabel>
              <ul className="space-y-2 text-[11px] text-white/85 sm:space-y-3 sm:text-sm">
                <li className="flex items-start gap-2 sm:items-center sm:gap-3">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime sm:mt-0 sm:h-4 sm:w-4" aria-hidden />
                  <span>{profile.location}</span>
                </li>
                <li className="flex items-start gap-2 sm:items-center sm:gap-3">
                  <Link2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime sm:mt-0 sm:h-4 sm:w-4" aria-hidden />
                  <a
                    href={profile.behance}
                    target="_blank"
                    rel="noreferrer"
                    className="min-w-0 break-all underline underline-offset-4 transition-colors hover:text-lime"
                  >
                    behance.net/harshadnimble
                  </a>
                </li>
                <li className="flex items-start gap-2 sm:items-center sm:gap-3">
                  <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime sm:mt-0 sm:h-4 sm:w-4" aria-hidden />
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

            <div className="rounded-xl border border-white/10 bg-[#1b1f1a]/90 p-3 sm:p-5">
              <SectionLabel>Education</SectionLabel>
              <ul className="space-y-2 sm:space-y-4">
                {education.map((item) => (
                  <li key={item.school}>
                    <p className="font-display text-[11px] font-bold leading-snug text-white sm:text-sm">{item.school}</p>
                    <p className="mt-0.5 text-[11px] text-white/65 sm:text-sm">{item.location}</p>
                    <p className="text-[11px] text-white/65 sm:text-sm">{item.period}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 rounded-xl border border-white/10 bg-[#1b1f1a]/90 p-3 sm:p-5 md:col-span-1">
              <SectionLabel>Certifications</SectionLabel>
              <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2.5 md:grid-cols-1 md:gap-3">
                {certifications.map((item) => (
                  <li key={item.name} className="text-[10.5px] leading-snug sm:text-sm">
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
