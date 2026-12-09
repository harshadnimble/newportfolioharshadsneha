"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  type MotionValue,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, Rocket, Sparkles, Zap } from "lucide-react";
import { FanGallery, type FanCard } from "@/components/ui/fan-gallery";
import LogoCloudSwap from "@/components/ui/logo-clouds";
import { BannerSlider, type BannerSlideItem } from "@/components/ui/banner-slider";

const EASE = [0.16, 1, 0.3, 1] as const;
const GRADIENT = "from-[#F16B0D] to-[#E61416]";

type ExperienceRole = {
  company: string;
  title: string;
  location: string;
  period: string;
  description: string;
  href?: string;
};

const experience: ExperienceRole[] = [
  {
    company: "Sharpsell.ai",
    href: "https://www.sharpsell.ai/",
    title: "Lead Motion Graphic Designer",
    location: "Andheri",
    period: "2026 – Present",
    description:
      "Led motion graphics, promotional videos, and digital creatives at SharpSell, ensuring brand consistency and delivering impactful visual content for AI-powered sales solutions.",
  },
  {
    company: "Filter Coffee Co.",
    title: "Senior Motion Graphic Designer",
    location: "Lower Parel",
    period: "2025 – 2026",
    description:
      "Designed engaging motion visuals for social media, ads, and product launches, increasing audience engagement and brand visibility.",
  },
  {
    company: "Logicloop & Realtte",
    title: "Senior Motion Graphic Designer",
    location: "Andheri",
    period: "2022 – 2023 / 2024 – 2025",
    description:
      "Adept at translating concepts into captivating visual narratives through advanced animation and design techniques.",
  },
  {
    company: "Primarc Peacan",
    title: "Senior Motion Graphic Designer",
    location: "Andheri",
    period: "2023 – 2024",
    description:
      "Creating visually compelling and dynamic animated elements, such as logos, text, and illustrations, to enhance storytelling and convey information in videos.",
  },
  {
    company: "Webshakers",
    title: "Senior Graphic Designer",
    location: "Malad",
    period: "2021 – 2022",
    description:
      "Proficient in design software, adept at collaborating with teams, and dedicated to delivering impactful designs that align with brand identity.",
  },
  {
    company: "Cyringe Media",
    title: "Associate Graphic Designer",
    location: "Malad",
    period: "2020 – 2021",
    description:
      "Entry-level Associate Graphic Designer with a passion for visual communication and a foundation in design principles.",
  },
  {
    company: "ED Marketing",
    title: "Graphic Designer",
    location: "Mira Road",
    period: "2018 – 2020",
    description:
      "Versatile Graphic Designer with a strong aesthetic sense and proficiency in industry-standard design tools.",
  },
];

const ROLE_COLORS = [
  "from-[#f7b898] via-[#f6d6bd] to-[#e6a27c]",
  "from-[#0a8b68] via-[#52b798] to-[#d0e4c5]",
  "from-[#f5bd24] via-[#f2d977] to-[#fbefbb]",
  "from-[#202e56] via-[#54719c] to-[#c0cad8]",
  "from-[#6c2b1f] via-[#b4593e] to-[#e9b79b]",
  "from-[#1d3b53] via-[#3f7ea6] to-[#bcdff0]",
  "from-[#4a1942] via-[#8c3f7c] to-[#d9a9d0]",
];

const whyWorkWithMe = [
  { icon: Rocket, title: "Rapid Project Delivery", detail: "Clear scoping and a focused process get new work moving fast, from first sketch to final files." },
  { icon: Sparkles, title: "Precision & Aesthetics", detail: "Meticulous design craftsmanship with full control over layouts, typography, and every interactive detail." },
  { icon: Zap, title: "Future-Proofed Designs", detail: "An approach that stays current with the latest tools and trends in interactive design and user experience." },
];

const fanCards: FanCard[] = [
  { src: "/projects/acelabs/radiant-ritual.jpg", label: "Acelabs", tags: ["Beauty", "Campaign"] },
  { src: "/projects/autohangar/gallery/media-01.jpg", label: "AutoHangar", tags: ["Automotive", "Digital"] },
  { src: "/projects/bharat-vedica/gallery/image-02.jpg", label: "Bharat Vedica", tags: ["Food", "Branding"] },
  { src: "/projects/bharti-jewellers/gallery/image-02.jpg", label: "Bharti Jewellers", tags: ["Jewellery", "Campaign"] },
  { src: "/projects/olivia/gallery/image-01.jpg", label: "Olivia", tags: ["Beauty", "Social"] },
  { src: "/projects/viopatch/gallery/image-09.jpg", label: "Viopatch", tags: ["Healthcare", "Campaign"] },
  { src: "/projects/7-aces/gallery/image-01.jpg", label: "7 Aces", tags: ["Sports", "Branding"] },
  { src: "/projects/porta-finestra-design/gallery/044d57148907479.62de515d2e0d6.png", label: "Porta Finestra Design", tags: ["Design", "Visual"] },
];

const bannerSliderItems: BannerSlideItem[] = [
  { src: "/img-sliders/viopatch.jpg", title: "Viopatch", category: "Healthcare Campaign" },
  { src: "/img-sliders/just-in-time.jpg", title: "Just In Time", category: "Watch Retail" },
  { src: "/img-sliders/autohangar.jpg", title: "AutoHangar", category: "Automotive Social" },
  { src: "/img-sliders/bharat-vedica.jpg", title: "Bharat Vedica", category: "Organic Food Brand" },
  { src: "/img-sliders/connplex.jpg", title: "Connplex Miniplex", category: "Cinema & Franchise" },
  { src: "/img-sliders/khelo-fantasy.jpg", title: "Khelo Fantasy Live", category: "Fantasy Sports" },
  { src: "/img-sliders/bharti-jewellers.jpg", title: "Bharti Jewellers", category: "Jewellery Brand" },
  { src: "/img-sliders/karishma.jpg", title: "Karishma Sarees & Suits", category: "Fashion Campaign" },
];

const services = [
  { title: "Brand Identity", bullets: ["Visual Systems", "Logo & Mark", "Style Guides", "Art Direction"] },
  { title: "UI/UX Design", bullets: ["Wireframing", "Prototyping", "User Research", "Design Systems"] },
  { title: "Web Design", bullets: ["Responsive Layouts", "Landing Pages", "Design Handoff", "CMS-ready Builds"] },
  { title: "Motion & Video", bullets: ["Micro-interactions", "Motion Graphics", "Scroll Effects", "Reels & Edits"] },
  { title: "Brand Strategy", bullets: ["Market Research", "Positioning", "Naming", "Brand Guidelines"] },
];

type CertificationItem = {
  id: "linkedin" | "hubspot" | "apple" | "google";
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  verifyUrl?: string;
};

const certifications: CertificationItem[] = [
  {
    id: "linkedin",
    name: "LinkedIn Content and Creative Design Certification",
    issuer: "LinkedIn",
    date: "Jul 2026",
    credentialId: "7ditcn3qhjaa",
    verifyUrl: "https://verify.skilljar.com/c/7ditcn3qhjaa",
  },
  {
    id: "hubspot",
    name: "Digital Marketing Certified",
    issuer: "HubSpot Academy",
    date: "Jun 2026",
    credentialId: "n5tlxw2k",
  },
  {
    id: "apple",
    name: "Apple Ads Certified",
    issuer: "Apple",
    date: "Jun 2026",
    credentialId: "oJJmtkjinj",
    verifyUrl: "https://certification-ads.apple.com/certificate/oJJmtkjinj",
  },
  {
    id: "google",
    name: "Fundamentals of Digital Marketing",
    issuer: "Google",
    date: "Jul 2026",
    credentialId: "469621459",
  },
];

const clients = ["Sharpsell.ai", "Lirante", "Sugee", "Cinetrade", "Sharpsell.ai", "Lirante", "Sugee", "Cinetrade"];
const clientPositions = [
  "left-[3%] top-[18%]",
  "right-[4%] top-[20%]",
  "left-[4%] top-[68%]",
  "right-[3%] top-[66%]",
  "left-[35%] top-[8%]",
  "right-[34%] top-[10%]",
  "left-[34%] top-[80%]",
  "right-[32%] top-[78%]",
];

const testimonials = [
  {
    quote: "An outstanding designer with a sharp eye for detail. The UI/UX work delivered exceeded all expectations.",
    name: "Rahul Sharma",
    title: "CTO, Sugee",
  },
  {
    quote: "Thoughtful design, clear communication, and a polished result from the first idea through delivery.",
    name: "Jayesh Patil",
    title: "CEO, Lirante",
  },
];

const questions: [string, string][] = [
  ["What kind of projects do you take on?", "I'm an independent visual designer who helps brands and products create clear, memorable digital experiences — covering brand identity, UI/UX, and motion design."],
  ["How quickly can you deliver a project?", "Timelines depend on scope — a brand identity system typically takes two to four weeks, while a small landing page can move in under a week."],
  ["Do you work with existing design systems and platforms?", "Yes. I can extend an existing design system or CMS setup rather than starting over, so the work fits with what your team already has."],
  ["What design standards do you follow?", "Every project follows accessible, semantic foundations and a consistent type and spacing system, so it feels coherent across every screen."],
  ["How do you stay current with design trends?", "I set aside time each month to experiment with new tools and interaction patterns, and study award-winning work to keep the craft sharp."],
];

function Reveal({
  children,
  className,
  delay = 0,
  as: Component = m.div,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: typeof m.div | typeof m.span;
}) {
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
}

function GradientCircleFill({ open }: { open?: boolean }) {
  return (
    <span
      className={`absolute inset-0 rounded-full bg-gradient-to-r ${GRADIENT} transition-transform duration-300 ease-in-out ${
        open ? "scale-100" : "scale-0 group-hover:scale-100"
      }`}
    />
  );
}

function ArrowBadge() {
  return (
    <span className="relative z-10 flex h-[3vw] w-[3vw] max-[1025px]:h-[7vw] max-[1025px]:w-[7vw] max-md:h-[9vw] max-md:w-[9vw] shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/30">
      <span className="transition-transform duration-300 ease-out group-hover:translate-x-[150%] group-hover:-translate-y-[150%]">
        <ArrowUpRight className="h-4 w-4 text-white" />
      </span>
      <span className="absolute -translate-x-[150%] translate-y-[150%] transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0">
        <ArrowUpRight className="h-4 w-4 text-white" />
      </span>
    </span>
  );
}

function RoleArtwork({ company, color }: { company: string; color: string }) {
  const isSharpsell = company === "Sharpsell.ai";
  const initials = company
    .split(/[\s&.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${color}`}>
      {isSharpsell ? (
        <>
          <div aria-hidden="true" className="absolute left-[8%] top-[13%] h-[70%] w-[42%] rotate-[-7deg] overflow-hidden rounded-[18px] border border-white/70 bg-white text-[#15251a] shadow-2xl">
            <div className="flex h-[16%] items-center justify-between border-b border-black/10 px-[8%]">
              <img src="/logos/Sharpsell.png" alt="" className="h-4 w-[38%] object-contain object-left" />
              <span className="text-[6px] font-medium text-black/55">Platform　 Technology　 Industries</span>
            </div>
            <div className="px-[9%] pt-[9%]">
              <p className="text-[6px] font-semibold uppercase tracking-[0.14em] text-emerald-700">The System of Execution for sales™</p>
              <h3 className="mt-[4%] text-[12px] font-bold leading-[1.08] tracking-tight sm:text-[15px]">Give your frontline an AI team, not another CRM to update.</h3>
              <p className="mt-[5%] max-w-[90%] text-[6px] leading-relaxed text-black/60 sm:text-[7px]">Capture every customer conversation, prepare sellers for what comes next, and do the work in between.</p>
              <span className="mt-[7%] inline-flex rounded-full bg-[#c2f22e] px-3 py-1 text-[6px] font-bold text-[#17200a]">Request a demo ↗</span>
              <div className="mt-[8%] flex gap-[5%] border-t border-black/10 pt-[6%] text-[6px] text-black/50"><span><b className="text-[9px] text-[#17200a]">2.2M+</b><br />users</span><span><b className="text-[9px] text-[#17200a]">100M+</b><br />touch points</span></div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute right-[8%] top-[19%] h-[65%] w-[34%] rotate-[6deg] overflow-hidden rounded-[18px] border border-white/70 bg-[#f8faf7] text-[#17231c] shadow-2xl">
            <div className="flex h-[13%] items-center justify-between border-b border-black/10 px-[8%] text-[7px] font-bold"><span>Sharpsell</span><span className="text-emerald-700">● Online</span></div>
            <div className="p-[8%]">
              <p className="text-[6px] text-black/45">Good morning, Rajesh</p>
              <h3 className="mt-1 text-[10px] font-bold leading-tight">Your sales day</h3>
              <div className="mt-[8%] rounded-lg bg-white p-[8%] shadow-sm"><p className="text-[6px] text-black/45">TODAY&apos;S PRIORITY</p><p className="mt-1 text-[7px] font-semibold">Follow up with 8 warm leads</p><div className="mt-2 h-1.5 rounded-full bg-[#c2f22e]" /></div>
              <div className="mt-[6%] grid grid-cols-2 gap-[5%]"><div className="rounded-lg bg-white p-[8%] shadow-sm"><p className="text-[6px] text-black/45">MEETINGS</p><p className="mt-1 text-[9px] font-bold">04</p></div><div className="rounded-lg bg-white p-[8%] shadow-sm"><p className="text-[6px] text-black/45">PIPELINE</p><p className="mt-1 text-[9px] font-bold">₹12L</p></div></div>
              <div className="mt-[7%] rounded-lg bg-[#e8f2dc] p-[8%]"><p className="text-[6px] font-semibold text-emerald-800">AI MEETING BRIEF</p><p className="mt-1 text-[6px] leading-relaxed text-black/60">Product fit, customer history and next best action, ready before your call.</p></div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div aria-hidden="true" className="absolute left-[12%] top-[15%] h-[70%] w-[34%] rotate-[-8deg] rounded-[20px] border border-white/60 bg-white/30 shadow-xl backdrop-blur-sm" />
          <div aria-hidden="true" className="absolute right-[12%] top-[20%] h-[64%] w-[34%] rotate-[7deg] rounded-[18px] border border-white/70 bg-white/55 shadow-xl backdrop-blur-sm">
            <span className="absolute left-[12%] top-[16%] h-2 w-2 rounded-full bg-white/80" />
            <span className="absolute left-[12%] top-[32%] h-[4px] w-[68%] rounded-full bg-black/15" />
            <span className="absolute left-[12%] top-[42%] h-[4px] w-[52%] rounded-full bg-black/10" />
            <span className="absolute bottom-[14%] left-[12%] right-[12%] h-[24%] rounded-lg bg-white/45" />
          </div>
          <span className="relative z-10 font-display text-4xl font-medium tracking-tight text-white drop-shadow sm:text-5xl">{initials}</span>
        </>
      )}
    </div>
  );
}

function RoleDetailCard({ role, index, parallax }: { role: ExperienceRole; index: number; parallax: MotionValue<number> }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#C2F22E] text-white">
      <m.div style={{ y: parallax, scale: 1.06 }} className="absolute inset-0">
        <RoleArtwork company={role.company} color={ROLE_COLORS[index % ROLE_COLORS.length]} />
      </m.div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-white/20 px-4 py-3 text-[8px] font-semibold sm:px-6 sm:py-4 sm:text-[10px] md:px-8">
        {role.href ? (
          <a href={role.href} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
            {role.company}
          </a>
        ) : (
          <span>{role.company}</span>
        )}
        <span className="rounded-full border border-white/50 px-3 py-1.5 uppercase tracking-wide">{role.period}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-8 sm:pb-8 md:px-10 md:pb-10">
        <p className="mb-3 text-[9px] font-medium uppercase tracking-[0.2em] text-white/75 sm:text-xs">Role · 0{index + 1}</p>
        <h3 className="max-w-[19ch] font-display text-xl font-semibold uppercase leading-[1.12] tracking-[0.02em] sm:text-3xl md:text-4xl">{role.title}</h3>
        <p className="mt-2 text-xs uppercase tracking-wide text-white/80 sm:text-sm">{role.location} / {role.period}</p>
        <p className="mt-4 max-w-lg text-xs leading-relaxed text-white/85 sm:text-sm md:text-base">{role.description}</p>
      </div>
    </div>
  );
}

function SelectedWork() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const previewParallax = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = Math.min(experience.length - 1, Math.floor(progress * experience.length));
    setActive((current) => (current === next ? current : next));
  });

  return (
    <section ref={sectionRef} id="selected-work" className="relative min-h-[100svh] w-full">
      <div className="flex min-h-[100svh] items-stretch overflow-hidden px-0 py-0 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-black/12 [background-image:radial-gradient(50%_50%_at_50%_50%,rgba(194,242,46,0.36)_0%,rgba(217,217,217,0)_100%)]"
        />
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-stretch md:grid-cols-[0.5fr_1fr]">
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 md:px-[5vw] md:py-10">
            <h2 className="mb-8 font-display text-4xl font-bold tracking-tight sm:mb-10 sm:text-5xl">
              My <span className="text-[#C2F22E]">Work Experience</span>
            </h2>
            <ul className="relative flex flex-col gap-6 border-l border-white/40 pl-6 sm:gap-8 sm:pl-8 md:gap-9">
              {experience.map((role, index) => (
                <li
                  key={`${role.company}-${index}`}
                  onMouseEnter={() => setActive(index)}
                  aria-current={active === index ? "step" : undefined}
                  className={`relative cursor-default transition-opacity duration-300 ${active === index ? "opacity-100" : "opacity-60"}`}
                >
                  <span
                    className={`absolute -left-[calc(1.5rem+5px)] top-2 h-3 w-3 rounded-full border border-white transition-colors duration-300 sm:-left-[calc(2rem+5px)] ${
                      active === index ? "bg-white" : "bg-transparent"
                    }`}
                  />
                  <h3 className={`font-display leading-tight transition-[font-size,font-weight] duration-300 ${active === index ? "text-[clamp(1.25rem,8vw,2.375rem)] font-bold md:text-[38px]" : "text-base font-normal sm:text-xl md:text-[1.4rem]"}`}>
                    {role.href ? (
                      <a href={role.href} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                        {role.company}
                      </a>
                    ) : (
                      role.company
                    )}
                  </h3>
                  <p className="mt-1 text-xs text-white/85 sm:text-sm md:text-base">{role.title}</p>
                </li>
              ))}
            </ul>
          </div>

          <div aria-live="polite" className="relative min-h-[62svh] overflow-hidden rounded-tl-2xl rounded-bl-2xl shadow-2xl md:min-h-[100svh] md:rounded-l-2xl md:rounded-r-none">
            <AnimatePresence mode="wait">
              <m.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <RoleDetailCard role={experience[active]} index={active} parallax={previewParallax} />
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyWorkWithMe() {
  return (
    <section id="work-with-me" className="relative isolate min-h-screen overflow-hidden px-6 pb-16 text-white sm:px-10 md:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-black/12 [background-image:radial-gradient(50%_50%_at_50%_50%,rgba(194,242,46,0.36)_0%,rgba(217,217,217,0)_100%)]"
      />
      <div className="relative mx-auto max-w-[1600px] pt-28 md:pt-40">
        <Reveal className="text-center">
          <h2 className="font-bold leading-[1.05] text-[clamp(1.8rem,8vw,3rem)] sm:text-5xl md:text-[clamp(4rem,5.8vw,7rem)]">
            Why <span className="text-[#C2F22E]">Work With Me?</span>
          </h2>
          <p className="mt-8 text-base text-white/90 sm:text-lg md:text-2xl">Fast-track your Digital Projects</p>
        </Reveal>

        <div className="mt-14 grid gap-12 sm:grid-cols-3 sm:gap-8 md:mt-[16vh] md:gap-[4.5vw]">
          {whyWorkWithMe.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.08} className="flex flex-col">
                <Icon className="h-11 w-11 text-[#C2F22E]" strokeWidth={1.5} />
                <h3 className="mt-12 font-display text-2xl font-normal sm:text-3xl md:mt-14 md:text-[2rem]">{item.title}</h3>
                <p className="mt-6 flex-1 text-base leading-relaxed text-white/85 md:mt-10 md:text-xl">{item.detail}</p>
              </Reveal>
            );
          })}
        </div>

      </div>

      <FanGallery
        title={<>Selected <span className="text-[#C2F22E]">Projects</span></>}
        cards={fanCards}
        className="relative z-10 min-h-0 px-0 py-16"
      >
        <BannerSlider items={bannerSliderItems} className="mt-10 mb-8" />
      </FanGallery>
      <LogoCloudSwap className="relative z-10 px-0 pb-0 pt-4" />
    </section>
  );
}

function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["80vw", "-90%"]);

  return (
    <section ref={sectionRef} id="services" aria-labelledby="audience-heading" className="relative min-h-[260vh] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(50%_50%_at_50%_50%,rgba(194,242,46,0.36)_0%,rgba(217,217,217,0)_100%)]"
      />
      <div className="px-6 pt-[8vw] sm:px-10 md:pt-[7vw] lg:px-[5.3vw]">
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C2F22E] sm:text-sm">
              Product &amp; Brand Designer
            </p>
            <h2
              id="audience-heading"
              className="max-w-[780px] font-display text-[clamp(2.8rem,6.8vw,6.1rem)] font-bold leading-[0.98] tracking-[-0.045em]"
            >
              <span className="block">Design That</span>
              <span className="block">Speaks</span>
              <span className="block text-[#C2F22E]">to Your Audience</span>
            </h2>
            <p className="mt-7 max-w-[540px] text-base leading-relaxed text-white/70 sm:text-lg sm:leading-[1.65]">
              I create brand identities, motion graphics, and digital experiences that help brands connect with the people they want to reach.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work-with-me"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C2F22E] px-6 py-3.5 text-sm font-semibold text-[#111210] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#b8e632] sm:px-7 sm:text-base"
              >
                View Selected Work <span aria-hidden="true">→</span>
              </a>
              <a
                href="#portfolio-contact"
                className="inline-flex items-center rounded-full border border-white/25 bg-black/25 px-6 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:border-[#C2F22E] hover:text-[#C2F22E] sm:px-7 sm:text-base"
              >
                Let&apos;s Collaborate
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative mx-auto h-[320px] w-full max-w-[560px] sm:h-[400px] lg:h-[430px]">
              <Link
                href="/portfolio/khelo-fantasy"
                aria-label="View Khelo Fantasy Live project"
                className="group absolute left-0 top-0 z-10 aspect-square w-[50%] overflow-hidden rounded-2xl border border-white/15 shadow-2xl transition-transform duration-300 hover:z-30 hover:scale-[1.03]"
              >
                <Image
                  src="/projects/khelo-fantasy/gallery/image-01.jpg"
                  alt="Khelo Fantasy Live campaign visual"
                  fill
                  sizes="(max-width: 1024px) 55vw, 320px"
                  className="object-cover"
                />
              </Link>

              <Link
                href="/portfolio/amg"
                aria-label="View Mercedes-AMG project"
                className="group absolute right-0 top-[10%] z-0 aspect-[1.05/1] w-[56%] overflow-hidden rounded-2xl border border-white/15 shadow-2xl transition-transform duration-300 hover:z-30 hover:scale-[1.03]"
              >
                <Image
                  src="/projects/amg/gallery/amgperformancecentermumbai_1660972921_2908774145010566318_11335775649.jpg"
                  alt="Mercedes-AMG campaign visual"
                  fill
                  sizes="(max-width: 1024px) 55vw, 320px"
                  className="object-cover"
                />
              </Link>

              <Link
                href="/portfolio/olivia"
                aria-label="View Olivia Beauty project"
                className="group absolute bottom-0 left-[34%] z-20 aspect-[16/10] w-[52%] overflow-hidden rounded-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:z-30 hover:scale-[1.03]"
              >
                <Image
                  src="/projects/olivia/gallery/image-01.jpg"
                  alt="Olivia Beauty campaign visual"
                  fill
                  sizes="(max-width: 1024px) 55vw, 320px"
                  className="object-cover"
                />
              </Link>

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute bottom-[3%] right-[3%] h-6 w-6 text-white/55 sm:h-7 sm:w-7"
                fill="currentColor"
              >
                <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
              </svg>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="relative flex flex-1 items-center">
          <m.div style={{ x }} className="flex gap-5 px-[10vw] will-change-transform">
            {services.map((service) => (
              <a
                key={service.title}
                href="#"
                className="group relative flex h-[60vh] min-h-[26rem] w-[82vw] max-w-[33rem] shrink-0 flex-col justify-between overflow-hidden rounded-[1rem] border border-white/20 bg-[#161616] p-7 sm:w-[60vw] sm:p-8 md:w-[42vw] md:p-9 xl:w-[27vw] xl:p-10"
              >
                <div className="radial-mask-bg-fill absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(194,242,46,0.36)_0%,rgba(217,217,217,0)_100%)]" />
                <div className="relative flex justify-end">
                  <ArrowBadge />
                </div>
                <div className="relative">
                  <h3 className="font-display text-[clamp(1.75rem,2.6vw,3rem)] font-bold">{service.title}</h3>
                  <ul className="mt-5 space-y-4">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-3 text-[clamp(1rem,1.3vw,1.5rem)] text-white">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </m.div>
        </div>
      </div>
    </section>
  );
}

function CertificatePreview({ item }: { item: CertificationItem }) {
  if (item.id === "linkedin") {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#BBD6F2] bg-gradient-to-br from-[#EAF3FD] via-[#FFFFFF] to-[#D4E7FA] p-5 text-[#111827] shadow-inner">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rotate-12 rounded-3xl bg-[#0A66C2]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 -rotate-12 rounded-full bg-[#0A66C2]/10"
        />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-[#0A66C2] text-xs font-extrabold text-white">
              in
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0A66C2]">
              Marketing Labs
            </span>
          </div>
          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
            Certificate
          </span>
        </div>

        <div className="relative my-auto py-2 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Presented to
          </p>
          <p className="mt-1 font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Harshad Nimble
          </p>
          <p className="mx-auto mt-1.5 max-w-[28ch] text-xs font-medium leading-snug text-[#0A66C2]">
            {item.name}
          </p>
        </div>

        <div className="relative flex items-center justify-between border-t border-slate-200/80 pt-2.5 text-[10px] text-slate-500">
          <span>Issued {item.date}</span>
          <span className="font-mono">ID: {item.credentialId}</span>
        </div>
      </div>
    );
  }

  if (item.id === "hubspot") {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-5 text-[#2D3E50] shadow-inner">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#FF7A59]/30"
        />
        <div className="relative flex items-center justify-between px-1.5 pt-0.5">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF7A59] text-white">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-[11px] font-bold tracking-wide text-[#2D3E50]">
              HubSpot Academy
            </span>
          </div>
          <span className="rounded-full bg-[#FF7A59]/12 px-2 py-0.5 text-[10px] font-semibold text-[#FF5C35]">
            Certified
          </span>
        </div>

        <div className="relative my-auto px-2 py-2 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            This certifies that
          </p>
          <p className="mt-1 font-display text-lg font-bold tracking-tight text-[#2D3E50] sm:text-xl">
            Harshad Nimble
          </p>
          <p className="mt-1.5 text-xs font-semibold text-[#FF5C35]">{item.name}</p>
        </div>

        <div className="relative flex items-center justify-between px-1.5 pb-0.5 text-[10px] text-slate-500">
          <span>Issued {item.date}</span>
          <span className="font-mono">ID: {item.credentialId}</span>
        </div>
      </div>
    );
  }

  if (item.id === "apple") {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-b from-[#FFFFFF] to-[#F4F4F5] p-5 text-zinc-900 shadow-inner">
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-zinc-900" aria-hidden="true">
              <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
            </svg>
            <span className="text-[11px] font-semibold tracking-tight text-zinc-900">
              Apple Ads
            </span>
          </div>
          <span className="text-[10px] font-medium uppercase tracking-widest text-zinc-400">
            Official Credential
          </span>
        </div>

        <div className="relative my-auto py-2 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-400">
            Certificate of Achievement
          </p>
          <p className="mt-1 font-display text-lg font-bold tracking-tight text-zinc-950 sm:text-xl">
            Harshad Nimble
          </p>
          <p className="mt-1.5 text-xs font-medium text-zinc-600">{item.name}</p>
        </div>

        <div className="relative flex items-center justify-between border-t border-zinc-200 pt-2.5 text-[10px] text-zinc-500">
          <span>Issued {item.date}</span>
          <span className="font-mono">ID: {item.credentialId}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-inner">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex h-1.5"
      >
        <span className="flex-1 bg-[#4285F4]" />
        <span className="flex-1 bg-[#EA4335]" />
        <span className="flex-1 bg-[#FBBC05]" />
        <span className="flex-1 bg-[#34A853]" />
      </div>
      <div className="relative flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#34A853]/12 text-xs font-extrabold text-[#34A853]">
            G
          </span>
          <span className="text-[11px] font-semibold tracking-wide text-slate-700">
            Google Digital Garage
          </span>
        </div>
        <span className="rounded-full bg-[#34A853]/12 px-2 py-0.5 text-[10px] font-semibold text-[#188038]">
          Verified
        </span>
      </div>

      <div className="relative my-auto py-2 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Awarded to
        </p>
        <p className="mt-1 font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
          Harshad Nimble
        </p>
        <p className="mt-1.5 text-xs font-medium text-slate-600">{item.name}</p>
      </div>

      <div className="relative flex items-center justify-between border-t border-slate-200 pt-2.5 text-[10px] text-slate-500">
        <span>Issued {item.date}</span>
        <span className="font-mono">ID: {item.credentialId}</span>
      </div>
    </div>
  );
}

function Awards() {
  return (
    <section
      id="awards"
      className="relative px-6 py-24 text-white sm:px-10 md:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-black/12" />
      <div className="mx-auto max-w-[1800px]">
        <Reveal>
          <h2 className="max-w-5xl text-[clamp(3.5rem,5.5vw,7rem)] font-bold leading-[1.05]">
            Awards and Industry<br /><span className="text-[#C2F22E]">Recognition</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-2 lg:gap-8">
          {certifications.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08} className="h-full">
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#161616]/90 p-5 shadow-2xl backdrop-blur-sm transition-colors duration-300 hover:border-[#C2F22E]/50 sm:p-6">
                <div
                  aria-hidden="true"
                  className="radial-mask-bg-fill pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(194,242,46,0.22)_0%,rgba(217,217,217,0)_100%)]"
                />

                <div className="relative">
                  <CertificatePreview item={item} />
                </div>

                <div className="relative mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#C2F22E]">
                      {item.issuer} · {item.date}
                    </p>
                  </div>

                  {item.verifyUrl && (
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#C2F22E] hover:text-[#C2F22E]"
                    >
                      Verify <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClientLogo({
  name,
  index,
  progress,
}: {
  name: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const x = useTransform(
    progress,
    [0.25, 0.65],
    [index % 2 === 0 ? "-16vw" : "16vw", "0vw"],
  );

  return (
    <m.span
      style={{ x }}
      className={`absolute ${clientPositions[index]} flex h-[9vw] min-w-[20vw] items-center justify-center whitespace-nowrap text-[clamp(1.25rem,3vw,3.5rem)] font-semibold tracking-tight text-white/60`}
    >
      {name}
    </m.span>
  );
}

function TrustedBy() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const headingOpacity = useTransform(scrollYProgress, [0, 0.35, 0.55], [1, 1, 0]);
  const gridOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
  const gridBlur = useTransform(scrollYProgress, [0.3, 0.6], [8, 2]);
  const gridFilter = useMotionTemplate`blur(${gridBlur}px)`;

  return (
    <section ref={sectionRef} id="clients" className="relative h-[180vh] text-center text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-black/12" />
      <div className="sticky top-0 flex h-screen w-full items-center justify-center">
        <m.div style={{ opacity: headingOpacity }} className="relative z-20 w-3/5 max-lg:w-4/5">
          <h3 className="text-[8vw] font-bold leading-[1.15] text-white sm:text-[5.5vw] md:text-[4vw]">
            Trusted by Founders and Creatives, <span className="text-[#C2F22E]">Built for Ambitious Brands.</span>
          </h3>
        </m.div>
      </div>
      <div className="sticky top-0 z-10 -mt-[100vh] h-screen w-full overflow-hidden">
        <m.div style={{ opacity: gridOpacity, filter: gridFilter }} className="absolute inset-0">
          {clients.map((name, index) => (
            <ClientLogo key={`${name}-${index}`} name={name} index={index} progress={scrollYProgress} />
          ))}
        </m.div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];

  const initials = (name: string) => name.split(" ").map((word) => word[0]).join("");

  return (
    <section id="testimonials" className="relative px-6 py-24 text-white sm:px-10 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-black/12" />
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="text-center text-[9vw] font-bold leading-tight sm:text-[5.2vw] md:text-[4vw]">
            Don&apos;t Take It from Me, <span className="text-[#C2F22E]">Take It from My Clients</span>
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="relative overflow-hidden rounded-[2vw] border border-white/10 bg-white/5">
            <AnimatePresence mode="wait">
              <m.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex min-h-[20rem] flex-col items-center justify-center gap-5 px-8 py-16 text-center sm:px-16"
              >
                <div>
                  <p className="font-display text-xl font-medium text-[#ff6b00] sm:text-2xl">{item.name}</p>
                  <p className="mt-1 text-sm text-white">{item.title}</p>
                </div>
                <p className="max-w-xl text-lg leading-[1.6] text-white/70 sm:text-xl">“{item.quote}”</p>
              </m.div>
            </AnimatePresence>
          </div>

          <div className="relative -top-[2vw] mt-0 flex items-center justify-center gap-0">
            {testimonials.map((t, index) => (
              <button
                key={t.name}
                type="button"
                aria-label={`Show testimonial from ${t.name}`}
                aria-current={index === active}
                onClick={() => setActive(index)}
                className={`-ml-[0.6vw] flex h-[5vw] w-[5vw] max-w-16 max-h-16 min-h-11 min-w-11 items-center justify-center rounded-full p-[0.3vw] font-display text-sm font-medium transition-all duration-300 ${
                  index === active
                    ? `bg-gradient-to-r ${GRADIENT} text-white opacity-100`
                    : "bg-white/10 text-white/60 opacity-60 hover:opacity-100"
                }`}
              >
                <span className="flex h-full w-full items-center justify-center rounded-full bg-[#070707]">
                  {initials(t.name)}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
              className="group relative flex size-12 items-center justify-center overflow-hidden rounded-full border border-white/20 text-white/80 transition-colors hover:text-white"
            >
              <GradientCircleFill />
              <ChevronLeft className="relative z-10 h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setActive((active + 1) % testimonials.length)}
              className="group relative flex size-12 items-center justify-center overflow-hidden rounded-full border border-white/20 text-white/80 transition-colors hover:text-white"
            >
              <GradientCircleFill />
              <ChevronRight className="relative z-10 h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative px-6 py-20 text-white sm:px-10 md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-black/12" />
      <div className="mx-auto max-w-[1800px]">
        <Reveal>
          <h2 className="text-center text-[clamp(3rem,5.5vw,7rem)] font-bold leading-[1.08]">
            Frequently Asked <span className="text-[#C2F22E]">Questions</span>
          </h2>
        </Reveal>

        <div className="mt-28 md:mt-40">
          {questions.map(([question, answer], index) => {
            const isOpen = open === index;

            return (
              <div key={question} className="border-b border-white/15 py-7 sm:py-8">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="group flex w-full items-center justify-between gap-6 text-left"
                >
                  <span className="text-lg font-normal sm:text-xl md:text-[1.75rem]">{question}</span>
                  <span className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 sm:size-14">
                    <GradientCircleFill open={isOpen} />
                    <span className="relative z-10 h-[2px] w-4 rounded-full bg-white" />
                    <span
                      className={`absolute z-10 h-[2px] w-4 rounded-full bg-white transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-0" : "rotate-90"
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[68rem] pt-4 pr-10 text-base leading-[1.65] text-white/80 sm:pt-5 sm:text-lg md:text-[1.4rem]">{answer}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactFooter() {
  const year = new Date().getFullYear();
  const socials = [
    { label: "Behance", href: "https://www.behance.net/harshadnimble" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harshad-nimble-43378a197/" },
  ];

  return (
    <footer id="portfolio-contact" className="relative overflow-hidden px-6 pb-16 pt-24 text-white sm:px-10 md:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-black/12" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(194,242,46,0.36)_0%,rgba(217,217,217,0)_100%)]"
      />
      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <div className="flex flex-col gap-10 rounded-[2.5rem] border border-white/30 bg-black/5 px-8 py-12 backdrop-blur-2xl sm:px-12 sm:py-16">
            <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
              <p className="font-display text-lg font-medium sm:text-xl">Harshad Nimble</p>
              <div className="flex flex-col items-start gap-6 sm:items-end">
                <p className="text-left text-[7.5vw] font-normal leading-[1.15] sm:max-w-sm sm:text-right sm:text-[3.4vw] md:text-[2.6vw]">
                  Ready to Bring Your Vision to Life?
                </p>
                <a
                  href="mailto:harshadnimble@gmail.com"
                  className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-medium text-[#111111] transition-transform hover:scale-[1.03]"
                >
                  Get in Touch <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 border-t border-white/15 pt-10 sm:flex-row sm:items-end">
              <div>
                <h6 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">Reach out</h6>
                <a
                  href="mailto:harshadnimble@gmail.com"
                  className="under-multi-parent mt-3 inline-block text-lg text-white"
                >
                  <span className="under-multi break-all text-base sm:text-lg">harshadnimble@gmail.com</span>
                </a>
              </div>
              <ul className="flex gap-4">
                {socials.map((social) => (
                  <li key={social.label} className="group">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="relative block overflow-hidden rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm transition-transform duration-300 group-hover:scale-95"
                    >
                      <span className="relative z-10 transition-colors duration-300 group-hover:text-[#070707]">{social.label}</span>
                      <span className="absolute inset-0 z-0 origin-center scale-0 rounded-full bg-white transition-transform duration-300 ease-in-out group-hover:scale-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col justify-between gap-2 text-sm text-white/45 sm:flex-row">
          <p>© {year} Harshad Nimble</p>
          <p>Visual Designer · Art Director</p>
        </div>
      </div>
    </footer>
  );
}

export default function PortfolioTwoSections() {
  return (
    <LazyMotion features={domAnimation}>
      <div className="text-white">
        <SelectedWork />
        <WhyWorkWithMe />
        <Services />
        <Awards />
        {/* <TrustedBy /> */}
        {/* <Testimonials /> */}
        {/* <FAQ /> */}
        <ContactFooter />
      </div>
    </LazyMotion>
  );
}
