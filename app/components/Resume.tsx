const workExperience = [
  {
    company: "Cognizant, Mumbai",
    role: "Experience Designer",
    period: "Sep 2016 – July 2020",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales.",
  },
  {
    company: "Sugee Pvt Limited, Mumbai",
    role: "UI/UX Designer",
    period: "Sep 2020 – July 2023",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales.",
  },
  {
    company: "Cinetstox, Mumbai",
    role: "Lead UX Designer",
    period: "Sep 2023 – Present",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales.",
  },
];

export default function Resume() {
  return (
    <section id="resume" className="py-24 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#c8ff00] font-semibold text-sm uppercase tracking-widest mb-2">Career Path</p>
          <h2 className="text-4xl font-black text-white mb-4">My <span className="text-[#C2F22E]">Work Experience</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Timeline - Left */}
          <div className="space-y-0">
            {workExperience.map((item, i) => (
              <div key={i} className="flex gap-6">
                {/* Timeline line + dot */}
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-[#c8ff00] border-4 border-[#0d0d0d] mt-1 shrink-0 z-10"></div>
                  {i < workExperience.length - 1 && (
                    <div className="w-0.5 flex-1 bg-[#c8ff00]/20 my-1"></div>
                  )}
                </div>
                {/* Content */}
                <div className="pb-10">
                  <h3 className="text-white font-bold text-base">{item.company}</h3>
                  <p className="text-[#c8ff00] text-sm font-medium mb-1">{item.role}</p>
                  <p className="text-gray-500 text-xs mb-2">{item.period}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right - Why Hire Me */}
          <div className="space-y-6">
            {/* Why Hire Me card */}
            <div className="bg-[#111] rounded-3xl p-8 border border-white/5">
              <div className="flex items-start gap-4 mb-6">
                <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
                    <ellipse cx="40" cy="28" rx="18" ry="22" fill="#333" />
                    <path d="M8 80 Q14 55 40 50 Q66 55 72 80 Z" fill="#2a2a2a" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-[#c8ff00] text-xl font-black mb-2">Why Hire me?</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales.
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1a1a1a] rounded-2xl p-4 text-center">
                  <p className="text-3xl font-black text-white">450<span className="text-[#c8ff00]">+</span></p>
                  <p className="text-xs text-gray-500 mt-1">Project Completed</p>
                </div>
                <div className="bg-[#1a1a1a] rounded-2xl p-4 text-center">
                  <p className="text-3xl font-black text-white">450<span className="text-[#c8ff00]">+</span></p>
                  <p className="text-xs text-gray-500 mt-1">Project Completed</p>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 mt-6 bg-[#c8ff00] text-black px-6 py-2.5 rounded-full font-bold text-sm hover:bg-[#b4e600] transition-colors"
              >
                Hire me
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Certifications */}
            <div className="bg-[#111] rounded-3xl p-6 border border-white/5">
              <h4 className="text-white font-bold mb-4">Certifications & Awards</h4>
              <div className="space-y-3">
                {[
                  { label: "Certified Product Designer", icon: "🏆" },
                  { label: "25+ Winning Awards", icon: "🥇" },
                  { label: "4.9/5 Average Ratings", icon: "⭐" },
                ].map((cert) => (
                  <div key={cert.label} className="flex items-center gap-3 text-sm text-gray-400">
                    <span className="text-lg">{cert.icon}</span>
                    {cert.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
