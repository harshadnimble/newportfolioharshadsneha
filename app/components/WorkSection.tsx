import { profile, type WorkSectionData } from "../lib/profile";

const tileGradients = [
  "from-lime to-mist",
  "from-ink to-ink-soft",
  "from-mist to-lime",
  "from-ink-soft to-ink",
];

export default function WorkSection({ data, index }: { data: WorkSectionData; index: number }) {
  const isDark = index % 2 === 1;

  return (
    <div className={isDark ? "bg-ink text-lime" : "bg-paper text-ink"}>
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <p
          className={`font-display text-xs font-bold uppercase tracking-[0.2em] mb-2 ${
            isDark ? "text-lime/70" : "text-muted"
          }`}
        >
          {data.label}
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-bold">{data.title}</h2>
        <p className={`mt-4 max-w-xl text-sm md:text-base ${isDark ? "text-lime/80" : "text-ink-soft"}`}>
          {data.description}
        </p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {tileGradients.map((gradient, i) => (
            <div
              key={i}
              className={`aspect-square rounded-2xl bg-gradient-to-br ${gradient} border ${
                isDark ? "border-lime/20" : "border-ink/10"
              } flex items-center justify-center`}
            >
              <span
                className={`font-display font-bold text-2xl ${
                  isDark ? "text-ink" : "text-ink/40"
                }`}
              >
                {profile.initials}
              </span>
            </div>
          ))}
        </div>

        <div
          className={`mt-8 rounded-2xl border px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
            isDark ? "border-lime/20" : "border-ink/10 bg-mist"
          }`}
        >
          <p className={`text-sm ${isDark ? "text-lime/80" : "text-ink-soft"}`}>
            Full case studies for this category are on Behance.
          </p>
          <a
            href={profile.behance}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm w-fit transition-colors ${
              isDark ? "bg-lime text-ink hover:bg-lime-dim" : "bg-ink text-lime hover:bg-ink-soft"
            }`}
          >
            View on Behance
          </a>
        </div>
      </div>
    </div>
  );
}
