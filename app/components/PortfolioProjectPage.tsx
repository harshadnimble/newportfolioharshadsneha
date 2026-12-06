import { readdirSync } from "node:fs";
import path from "node:path";
import { ProjectGallery } from "@/components/ui/project-gallery";

type PortfolioProjectPageProps = {
  slug: string;
  title: string;
  description: string;
};

export default function PortfolioProjectPage({ slug, title, description }: PortfolioProjectPageProps) {
  const directory = path.join(process.cwd(), "public", "projects", slug, "gallery");
  const items = readdirSync(directory)
    .filter((filename) => /\.(jpe?g|png|mp4)$/i.test(filename))
    .sort()
    .map((filename) => {
      const video = /\.mp4$/i.test(filename);
      return {
        src: `/projects/${slug}/gallery/${encodeURIComponent(filename)}`,
        alt: `${title} campaign ${filename}`,
        ...(video ? { kind: "video" as const } : {}),
      };
    });

  return (
    <main className="min-h-screen bg-[rgba(17,18,16,0.15)] [background-image:radial-gradient(50%_50%_at_50%_50%,rgba(194,242,46,0.36)_0%,rgba(217,217,217,0)_100%)] px-5 py-8 text-[#f6f6ef] sm:px-8 md:px-12 md:py-12">
      <div className="mx-auto max-w-7xl">
        <a href="/portfolio" className="inline-flex min-h-11 items-center text-sm font-medium text-white/70 transition-colors hover:text-white">
          <span aria-hidden="true" className="mr-2">←</span>Back to portfolio
        </a>
        <header className="mb-10 mt-10 max-w-3xl sm:mb-14 md:mt-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">Selected project</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">{title}</h1>
          <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">{description}</p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">{items.length} campaign assets</p>
        </header>
        <ProjectGallery items={items} />
      </div>
    </main>
  );
}
