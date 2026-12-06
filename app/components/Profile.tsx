import { certifications, education, interests, profile, tools } from "../lib/profile";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-muted mb-4">
      {children}
    </p>
  );
}

export default function Profile() {
  return (
    <section id="profile" className="bg-paper">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-12 gap-10">
        {/* About */}
        <div className="md:col-span-7">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-ink text-lime flex items-center justify-center font-display font-bold text-xl shrink-0">
              {profile.initials}
            </div>
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-muted">
                About
              </p>
              <h2 className="font-display text-2xl font-bold">{profile.name}</h2>
            </div>
          </div>
          <p className="text-lg leading-relaxed text-ink-soft max-w-xl">{profile.bio}</p>

          <div className="mt-8">
            <SectionLabel>Tools</SectionLabel>
            <div className="flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="w-12 h-12 rounded-xl bg-mist border border-ink/10 flex items-center justify-center font-display font-bold text-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <SectionLabel>Interests</SectionLabel>
            <div className="flex flex-wrap gap-2">
              {interests.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full bg-mist border border-ink/10 text-sm font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Contact / Education */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="rounded-2xl bg-mist border border-ink/10 p-6">
            <SectionLabel>Contact</SectionLabel>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <span aria-hidden>📍</span>
                {profile.location}
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden>🔗</span>
                <a href={profile.behance} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                  behance.net/harshadnimble
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden>💼</span>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-mist border border-ink/10 p-6">
            <SectionLabel>Education</SectionLabel>
            <ul className="space-y-4">
              {education.map((item) => (
                <li key={item.school}>
                  <p className="font-display font-bold text-sm">{item.school}</p>
                  <p className="text-sm text-muted">{item.location}</p>
                  <p className="text-sm text-muted">{item.period}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-mist border border-ink/10 p-6">
            <SectionLabel>Certifications</SectionLabel>
            <ul className="space-y-3">
              {certifications.map((item) => (
                <li key={item.name} className="text-sm">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-muted"> — {item.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
