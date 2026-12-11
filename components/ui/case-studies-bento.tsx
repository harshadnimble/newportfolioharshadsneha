"use client";

import Image from "next/image";
import Link from "next/link";
import { Award, Eye, Heart, Share2, Star, ThumbsUp } from "lucide-react";

type CaseStudyCard = {
  slug: string;
  title: string;
  subtitle: string;
  disciplines: string;
  primaryImage: string;
  secondaryImage: string;
  likes: string;
  views: string;
  featured?: boolean;
};

const CASE_STUDIES: CaseStudyCard[] = [
  {
    slug: "bharti-jewellers",
    title: "BHARTI JEWELLERS",
    subtitle: "Luxury Brand Identity & UI/UX",
    disciplines: "Branding · UI/UX · Art Direction",
    primaryImage: "/projects/bharti-jewellers/gallery/image-02.jpg",
    secondaryImage: "/projects/bharti-jewellers/gallery/image-01.jpg",
    likes: "2.4k",
    views: "18k",
    featured: true,
  },
  {
    slug: "khelo-fantasy",
    title: "KHELO FANTASY LIVE",
    subtitle: "Motion & Product Design",
    disciplines: "Motion Graphics · Product UI",
    primaryImage: "/projects/khelo-fantasy/gallery/image-01.jpg",
    secondaryImage: "/projects/khelo-fantasy/gallery/image-02.jpg",
    likes: "1.8k",
    views: "12k",
  },
  {
    slug: "connplex",
    title: "CONNPLEX CINEMAS",
    subtitle: "Full Brand Experience",
    disciplines: "Brand Identity · Mobile Design",
    primaryImage: "/projects/connplex/gallery/image-01.jpg",
    secondaryImage: "/projects/connplex/gallery/image-02.jpg",
    likes: "1.5k",
    views: "9.4k",
  },
  {
    slug: "viopatch",
    title: "VIOPATCH",
    subtitle: "Health & Wellness Campaign",
    disciplines: "Packaging · Advertising · UI",
    primaryImage: "/projects/viopatch/gallery/image-09.jpg",
    secondaryImage: "/projects/viopatch/gallery/image-01.jpg",
    likes: "1.2k",
    views: "8.1k",
  },
  {
    slug: "autohangar",
    title: "AUTO HANGAR",
    subtitle: "Automotive Social & Service Campaign",
    disciplines: "Automotive · Motion · Advertising",
    primaryImage: "/projects/autohangar/gallery/media-01.jpg",
    secondaryImage: "/projects/autohangar/gallery/media-02.jpg",
    likes: "1.4k",
    views: "9.8k",
  },
  {
    slug: "olivia",
    title: "OLIVIA BEAUTY",
    subtitle: "Cosmetics Motion Campaign",
    disciplines: "Motion Design · Advertising",
    primaryImage: "/projects/olivia/gallery/image-01.jpg",
    secondaryImage: "/projects/olivia/gallery/image-02.jpg",
    likes: "1.1k",
    views: "7.5k",
  },
];

export interface ArchiveProject {
  src: string;
  title: string;
  href?: string;
}

export default function CaseStudiesBento({
  allProjects,
}: {
  allProjects?: ArchiveProject[];
}) {
  const [hero, ...secondary] = CASE_STUDIES;

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative px-3.5 pb-10 pt-4 text-white sm:px-8 sm:pb-20 sm:pt-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="rounded-2xl border border-white/14 bg-[#121411]/92 p-3 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-7 lg:p-8">
          {/* Top Behance Creator Bar */}
          <div className="flex flex-row flex-wrap items-center justify-between gap-2.5 border-b border-white/12 pb-3 sm:gap-4 sm:pb-5">
            <div className="flex items-center gap-2 sm:gap-3.5">
              <Image
                src="/harshad.png"
                alt="Harshad Nimble"
                width={44}
                height={44}
                className="h-8 w-8 rounded-full border border-[#C2F22E]/45 object-cover sm:h-11 sm:w-11"
              />
              <div>
                <div className="flex items-center gap-1.5 sm:gap-2.5">
                  <p className="font-display text-xs font-bold text-white sm:text-lg">
                    Harshad Nimble
                  </p>
                  <a
                    href="https://www.behance.net/harshadnimble"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.06] px-2 py-0.5 text-[9px] font-semibold text-white/90 transition-colors hover:border-[#C2F22E] hover:text-[#C2F22E] sm:px-3 sm:text-[11px]"
                  >
                    Follow
                  </a>
                </div>
                <p className="text-[10px] text-white/55 sm:mt-0.5 sm:text-xs">Visual Designer &amp; Motion Director</p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-1 sm:items-end sm:gap-2">
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-white/80 sm:gap-2 sm:text-xs">
                <span className="inline-flex h-4 items-center rounded bg-[#1769FF] px-1 text-[8px] font-extrabold text-white sm:h-5 sm:px-1.5 sm:text-[10px]">
                  Bē
                </span>
                <Award className="h-3 w-3 text-amber-400 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>Featured in Motion · Graphic Design · UI/UX</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 text-[9px] text-white/60 sm:gap-4 sm:text-[11px]">
                <span className="inline-flex items-center gap-1 sm:gap-1.5">
                  <ThumbsUp className="h-2.5 w-2.5 text-white/50 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Appreciations:</span>{" "}
                  <strong className="font-semibold text-white">12.8k</strong>
                </span>
                <span className="inline-flex items-center gap-1 sm:gap-1.5">
                  <Eye className="h-2.5 w-2.5 text-white/50 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Views:</span>{" "}
                  <strong className="font-semibold text-white">98k</strong>
                </span>
                <a
                  href="https://www.behance.net/harshadnimble"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-white/70 transition-colors hover:text-[#C2F22E]"
                >
                  <Share2 className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  Share
                </a>
              </div>
            </div>
          </div>

          {/* Section Title */}
          <div className="mt-3 sm:mt-6">
            <h2
              id="case-studies-heading"
              className="font-display text-base font-bold uppercase tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              Selected Projects · <span className="text-[#C2F22E]">Case Studies</span>
            </h2>
            <p className="mt-1 max-w-2xl text-[10px] text-white/60 sm:mt-1.5 sm:text-sm">
              A curated collection of brand identity, UI/UX, motion graphics, and digital campaigns by Harshad Nimble.
            </p>
          </div>

          {/* Bento Showcase Grid (exact 12-col desktop bento structure on both mobile & desktop) */}
          <div className="mt-3 grid grid-cols-12 gap-1.5 sm:mt-6 sm:gap-4">
            {/* Hero Feature Card */}
            <Link
              href={`/portfolio/${hero.slug}`}
              className="group relative col-span-8 row-span-2 flex min-h-[175px] flex-col justify-end overflow-hidden rounded-xl border border-[#C2F22E]/75 bg-[#17120e] shadow-[0_0_28px_rgba(194,242,46,0.14)] transition-all duration-300 hover:border-[#C2F22E] sm:min-h-[380px] sm:rounded-2xl lg:min-h-[420px]"
            >
              <div className="absolute inset-0 grid grid-cols-[1.35fr_0.65fr] gap-1 p-1.5 sm:gap-2 sm:p-3">
                <div className="relative h-full w-full overflow-hidden rounded-lg sm:rounded-xl">
                  <Image
                    src={hero.primaryImage}
                    alt={`${hero.title} primary showcase`}
                    fill
                    sizes="(max-width: 1024px) 55vw, 680px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="relative h-full w-full overflow-hidden rounded-lg sm:rounded-xl">
                  <Image
                    src={hero.secondaryImage}
                    alt={`${hero.title} campaign detail`}
                    fill
                    sizes="(max-width: 1024px) 25vw, 320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10"
              />

              <span className="absolute left-2 top-2 z-10 inline-flex items-center rounded-full bg-[#C2F22E] px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.12em] text-[#111111] shadow-[0_0_16px_rgba(194,242,46,0.45)] sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-[10px]">
                Hero Feature
              </span>

              <div className="relative z-10 flex flex-col justify-between gap-1 p-2 sm:flex-row sm:items-end sm:gap-3 sm:p-6">
                <div>
                  <h3 className="font-display text-[10px] font-bold leading-tight tracking-tight text-white sm:text-2xl">
                    {hero.title} <span className="hidden font-medium text-white/80 sm:inline">— {hero.subtitle}</span>
                  </h3>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[7.5px] text-white/75 sm:mt-2 sm:gap-2.5 sm:text-xs">
                    <span className="truncate">{hero.disciplines}</span>
                    <span className="hidden items-center gap-1 rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-amber-300 sm:inline-flex">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                      Featured on Behance
                    </span>
                  </div>
                </div>

                <div className="hidden items-center gap-3 text-xs text-white/80 sm:flex">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" aria-hidden="true" />
                    {hero.likes}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
                    {hero.views}
                  </span>
                </div>
              </div>
            </Link>

            {/* Remaining 5 Bento Cards */}
            {secondary.map((item) => (
              <Link
                key={item.slug}
                href={`/portfolio/${item.slug}`}
                className="group relative col-span-4 flex flex-col justify-between overflow-hidden rounded-lg border border-white/14 bg-[#171915] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C2F22E]/60 sm:rounded-2xl"
              >
                <div className="grid aspect-[16/9] w-full grid-cols-[1.2fr_0.8fr] gap-0.5 p-1 sm:gap-1.5 sm:p-2">
                  <div className="relative h-full w-full overflow-hidden rounded sm:rounded-lg">
                    <Image
                      src={item.primaryImage}
                      alt={`${item.title} showcase`}
                      fill
                      sizes="(max-width: 1024px) 25vw, 280px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="relative h-full w-full overflow-hidden rounded sm:rounded-lg">
                    <Image
                      src={item.secondaryImage}
                      alt={`${item.title} detail`}
                      fill
                      sizes="(max-width: 1024px) 16vw, 180px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-0.5 px-1.5 pb-1.5 pt-0.5 sm:gap-2 sm:px-4 sm:pb-4 sm:pt-1">
                  <div>
                    <h3 className="truncate font-display text-[8px] font-bold leading-tight tracking-tight text-white sm:whitespace-normal sm:text-base">
                      {item.title} <span className="hidden font-normal text-white/75 sm:inline">— {item.subtitle}</span>
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-1 text-[7px] text-white/55 sm:gap-2 sm:text-[11px]">
                    <span className="hidden truncate sm:inline">{item.disciplines}</span>
                    <div className="flex shrink-0 items-center gap-1.5 text-white/75 sm:gap-2.5">
                      <span className="inline-flex items-center gap-0.5 sm:gap-1">
                        <Heart className="h-2 w-2 fill-rose-500 text-rose-500 sm:h-3 sm:w-3" aria-hidden="true" />
                        {item.likes}
                      </span>
                      <span className="inline-flex items-center gap-0.5 sm:gap-1">
                        <Eye className="h-2 w-2 text-white/50 sm:h-3 sm:w-3" aria-hidden="true" />
                        {item.views}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Complete Project Archive Grid */}
        {allProjects && allProjects.length > 0 && (
          <div className="mt-6 sm:mt-16">
            <div className="flex flex-wrap items-end justify-between gap-2 sm:gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2F22E] sm:text-[11px]">
                  Complete Archive
                </p>
                <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-white sm:mt-1.5 sm:text-3xl">
                  All Selected <span className="text-[#C2F22E]">Works ({allProjects.length})</span>
                </h3>
              </div>
              <p className="text-[10px] text-white/55 sm:text-sm">
                Click any project card to open its full case study.
              </p>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-7 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {allProjects.map((project, idx) => (
                <Link
                  key={project.title}
                  href={project.href ?? "/portfolio"}
                  className="group overflow-hidden rounded-lg border border-white/12 bg-[#141713]/90 p-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C2F22E]/60 sm:rounded-2xl sm:p-3"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded bg-[#0e100d] sm:rounded-xl">
                    <Image
                      src={project.src}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 30vw, (max-width: 1024px) 46vw, 320px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5 sm:mt-3 sm:gap-2 sm:px-1">
                    <p className="truncate text-[9px] font-semibold text-white/90 group-hover:text-[#C2F22E] sm:text-sm">
                      {project.title}
                    </p>
                    <span className="hidden shrink-0 font-mono text-[10px] text-white/45 sm:inline">
                      {String(idx + 1).padStart(2, "0")}/{allProjects.length}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
