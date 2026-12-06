import { ProjectGallery } from "@/components/ui/project-gallery";

const imageAssets = Array.from({ length: 10 }, (_, index) => ({
  src: `/projects/bharat-vedica/gallery/image-${String(index + 1).padStart(2, "0")}.jpg`,
  alt: `Bharat Vedica campaign visual ${index + 1}`,
  kind: "image" as const,
}));

const videoAssets = Array.from({ length: 3 }, (_, index) => ({
  src: `/projects/bharat-vedica/gallery/video-${String(index + 1).padStart(2, "0")}.mp4`,
  alt: `Bharat Vedica campaign video ${index + 1}`,
  kind: "video" as const,
}));

const gallery = [...imageAssets, ...videoAssets];

export default function BharatVedicaProjectPage() {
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
            Bharat Vedica Organics
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
            Social campaign work celebrating Bharat Vedica&apos;s A2 Gir Cow Ghee, traditional Vedic processes,
            and the rituals around the product.
          </p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            {gallery.length} project assets · {imageAssets.length} images · {videoAssets.length} videos
          </p>
        </header>

        <ProjectGallery items={gallery} />
      </div>
    </main>
  );
}
