import { ProjectGallery } from "@/components/ui/project-gallery";

const videoAssets = new Set([5, 6, 7, 8, 9, 10, 11, 12, 13, 16, 17, 18, 21, 22, 31]);

const gallery = Array.from({ length: 47 }, (_, index) => {
  const number = index + 1;
  const extension = number === 3 ? "avif" : number === 4 ? "webp" : videoAssets.has(number) ? "mp4" : "jpg";
  const kind = videoAssets.has(number) ? ("video" as const) : ("image" as const);

  return {
    src: `/projects/acelabs/gallery/media-${String(number).padStart(2, "0")}.${extension}`,
    kind,
    alt: kind === "video" ? `Acelabs campaign video ${number}` : `Acelabs campaign visual ${number}`,
  };
});

export default function AcelabsProjectPage() {
  return (
    <main className="min-h-screen bg-[rgba(17,18,16,0.15)] [background-image:radial-gradient(50%_50%_at_50%_50%,rgba(194,242,46,0.36)_0%,rgba(217,217,217,0)_100%)] px-5 py-8 text-[#f6f6ef] sm:px-8 md:px-12 md:py-12">
      <div className="mx-auto max-w-7xl">
        <a
          href="/portfolio"
          className="inline-flex min-h-11 items-center text-sm font-medium text-white/70 transition-colors hover:text-white"
        >
          <span aria-hidden="true" className="mr-2">←</span>
          Back to portfolio
        </a>

        <header className="mb-10 mt-10 max-w-3xl sm:mb-14 md:mt-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">Selected project</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Acelabs
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
            Skincare brand campaign for Acelabs Lumiere, bringing together a radiant-routine launch,
            product stories, and social creatives in a clear, consistent visual system.
          </p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            {gallery.length} campaign assets · 30 images · 15 videos · 2 logo files
          </p>
        </header>

        <ProjectGallery items={gallery} />
      </div>
    </main>
  );
}
