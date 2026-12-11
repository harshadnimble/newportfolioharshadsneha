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
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Award, Check, ChevronLeft, ChevronRight, Clapperboard, Mail, Phone } from "lucide-react";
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
  tags: string;
  shortTags: string;
  href?: string;
  logo?: string;
  logoDarkBg?: boolean;
  navItems: [string, string, string, string];
  eyebrow: string;
  showcaseTitle: string;
  showcaseBody: string;
  ctaLabel: string;
  cardTitle: string;
  perfMetric: string;
  statA: [string, string];
  statB: [string, string];
  pillars: [string, string, string];
  mobileBrand?: string;
  mobileTitle: string;
  mobileSubtitle: string;
  mobileTask: string;
  mobileStatA: [string, string];
  mobileStatB: [string, string];
  mobileActivityTitle: string;
};

const experience: ExperienceRole[] = [
  {
    company: "Sharpsell.ai",
    href: "https://www.sharpsell.ai/",
    logo: "/company-logos/sharpsell.png",
    title: "Lead Motion Graphic Designer",
    location: "Andheri",
    period: "2026 – Present",
    tags: "Motion Design · Product UI Animation · 2D Explainer · Visual Systems",
    shortTags: "Design · Motion · Brand",
    description:
      "Lead motion graphics, promotional videos, and digital creatives at SharpSell, ensuring brand consistency and delivering impactful visual content for AI-powered sales technology.",
    navItems: ["Platform", "Solutions", "Technology", "Resources"],
    eyebrow: "THE SYSTEM OF EXECUTION™ FOR SALES",
    showcaseTitle: "Give your frontline an AI team, not another CRM to update.",
    showcaseBody:
      "AI Sales CRM running over Salesforce, SAP & core systems — capturing voice updates in 11+ languages and preparing sellers before every pitch.",
    ctaLabel: "Request a Demo",
    cardTitle: "Enterprise Execution",
    perfMetric: "20+ AI Agents",
    statA: ["2.2M+", "Frontline Users"],
    statB: ["100M+", "Touchpoints / Yr"],
    pillars: ["Voice AI Capture", "AI Coach", "AI Enablement"],
    mobileBrand: "sharpsell.ai",
    mobileTitle: "AI Sales CRM",
    mobileSubtitle: "Built for field sellers",
    mobileTask: "Voice sync: Salesforce & SAP",
    mobileStatA: ["20+", "AI Agents"],
    mobileStatB: ["11+", "Languages"],
    mobileActivityTitle: "Trusted · LIC, Tata Motors, Axis",
  },
  {
    company: "Filter Coffee Co.",
    href: "https://filter-coffee-co.vercel.app/",
    title: "Senior Motion Graphic Designer",
    location: "Lower Parel",
    period: "2025 – 2026",
    tags: "Social Motion · Ad Creatives · Product Launches · Brand Reels",
    shortTags: "Motion · Social · Reels",
    description:
      "Designed engaging motion visuals for social media, ads, and product launches, increasing audience engagement and brand visibility.",
    navItems: ["Work", "Services", "Brands", "About"],
    eyebrow: "CREATIVE & DIGITAL MARKETING AGENCY · MUMBAI",
    showcaseTitle: "Creative digital marketing & content built for iconic consumer brands.",
    showcaseBody:
      "Full-service creative studio specializing in branding, social media management, content production, digital strategy & influencer campaigns.",
    ctaLabel: "Visit Website",
    cardTitle: "Agency Reach",
    perfMetric: "Est. 2014",
    statA: ["10+ Yrs", "Creative Craft"],
    statB: ["100+", "Brand Mandates"],
    pillars: ["Social Media", "Content & Video", "Influencer & PR"],
    mobileBrand: "filtercoffeeco",
    mobileTitle: "Filter Coffee Co.",
    mobileSubtitle: "Mumbai · Creative Agency",
    mobileTask: "Social & video production",
    mobileStatA: ["2014", "Founded"],
    mobileStatB: ["100+", "Brands"],
    mobileActivityTitle: "Clients · Nykaa, Starbucks, L'Oréal",
  },
  {
    company: "Logicloop & Realtte",
    href: "https://logicloop.io/#firstPage",
    logo: "/company-logos/logicloop.png",
    logoDarkBg: true,
    title: "Senior Motion Graphic Designer",
    location: "Andheri",
    period: "2022 – 2023 / 2024 – 2025",
    tags: "Visual Narratives · Kinetic Type · Advanced Motion · Digital Ads",
    shortTags: "Motion · Narrative · Ads",
    description:
      "Adept at translating concepts into captivating visual narratives through advanced animation and design techniques.",
    navItems: ["Branding", "Marketing", "Tech", "Clients"],
    eyebrow: "DIGITAL TRANSFORMATION, TECH & PERFORMANCE AGENCY",
    showcaseTitle: "360° digital marketing, branding & MarTech built to scale.",
    showcaseBody:
      "Tech-first agency across Mumbai, Dubai & UK delivering ad films, SEO, performance media, custom apps, and enterprise Odoo solutions.",
    ctaLabel: "Visit Logicloop",
    cardTitle: "Global Footprint",
    perfMetric: "Est. 2017",
    statA: ["3 Hubs", "Mumbai · Dubai · UK"],
    statB: ["360°", "Tech & Growth"],
    pillars: ["Branding & Film", "Performance Ads", "MarTech & ERP"],
    mobileBrand: "logicloop.io",
    mobileTitle: "Logicloop Digital",
    mobileSubtitle: "Tech · Brand · Performance",
    mobileTask: "Triplead & full-funnel growth",
    mobileStatA: ["2017", "Founded"],
    mobileStatB: ["360°", "Full-Funnel"],
    mobileActivityTitle: "Sectors · Real Estate, Health, Ed",
  },
  {
    company: "Primarc Pecan",
    href: "https://primarcpecan.com/",
    logo: "/company-logos/primarc-pecan.webp",
    title: "Senior Motion Graphic Designer",
    location: "Andheri",
    period: "2023 – 2024",
    tags: "Logo Animation · Dynamic Illustrations · Video Storytelling",
    shortTags: "Motion · E-Commerce · Video",
    description:
      "Creating visually compelling and dynamic animated elements, such as logos, text, and illustrations, to enhance storytelling and convey information in videos.",
    navItems: ["Strategy", "Marketplace", "D2C", "Pulse"],
    eyebrow: "END-TO-END E-COMMERCE & MARKETPLACE ENABLER",
    showcaseTitle: "Scaling brands across marketplaces, D2C storefronts & retail.",
    showcaseBody:
      "Full-funnel Amazon & Flipkart management, A+ brand stores, ROAS advertising, warehouse fulfillment, and Primarc Pecan Pulse analytics.",
    ctaLabel: "Visit Primarc Pecan",
    cardTitle: "Marketplace Growth",
    perfMetric: "ROAS Lift",
    statA: ["Amazon+", "A+ Brand Stores"],
    statB: ["Pulse", "Live Analytics"],
    pillars: ["Marketplace Ops", "ROAS Growth", "D2C Solutions"],
    mobileBrand: "primarcpecan",
    mobileTitle: "Primarc Pecan Pulse",
    mobileSubtitle: "E-Commerce · Marketplace · D2C",
    mobileTask: "Amazon & Flipkart brand stores",
    mobileStatA: ["EBC+", "Listings"],
    mobileStatB: ["D2C", "Scale"],
    mobileActivityTitle: "Strategy · Ads · Fulfillment",
  },
  {
    company: "Webshakers",
    href: "https://www.webshakers.in/index.html",
    logo: "/company-logos/webshakers.png",
    title: "Senior Graphic Designer",
    location: "Malad",
    period: "2021 – 2022",
    tags: "Brand Identity · Campaign Graphics · Team Collaboration",
    shortTags: "Graphic · Brand · Identity",
    description:
      "Proficient in design software, adept at collaborating with teams, and dedicated to delivering impactful designs that align with brand identity.",
    navItems: ["Branding", "Digital", "AR Tech", "Media"],
    eyebrow: "DIGITAL MARKETING, BRANDING & AR AGENCY · MUMBAI & USA",
    showcaseTitle: "Analytical creativity blended across branding, web & AR media.",
    showcaseBody:
      "Full-service agency established in 2018 crafting brand identities, social & PPC campaigns, web builds, video production, and interactive AR experiences.",
    ctaLabel: "Visit WebShakers",
    cardTitle: "Omnichannel Reach",
    perfMetric: "Est. 2018",
    statA: ["IN + US", "Global Ops"],
    statB: ["AR + Web", "Creative Tech"],
    pillars: ["Brand & Print", "SMM & PPC", "Web & AR Tech"],
    mobileBrand: "webshakers.in",
    mobileTitle: "WebShakers",
    mobileSubtitle: "Mumbai · USA · Est. 2018",
    mobileTask: "Brand USP, SMM & AR campaigns",
    mobileStatA: ["SEO/PPC", "Growth"],
    mobileStatB: ["AR", "Solutions"],
    mobileActivityTitle: "Branding · Video · Digital PR",
  },
  {
    company: "Cyringe Media",
    href: "https://cyringe.ai/",
    logo: "/company-logos/cyringe.png",
    title: "Associate Graphic Designer",
    location: "Malad",
    period: "2020 – 2021",
    tags: "Visual Communication · Layout Systems · Social Creatives",
    shortTags: "Visual · Layout · AI Marketing",
    description:
      "Entry-level Associate Graphic Designer with a passion for visual communication and a foundation in design principles.",
    navItems: ["Platform", "Workflows", "Content", "Brands"],
    eyebrow: "AI-POWERED SOCIAL & DIGITAL MARKETING PLATFORM",
    showcaseTitle: "Automating creative strategy, content & social publishing.",
    showcaseBody:
      "Built to bridge creative agencies and growing businesses with generative AI workflows for visuals, copy, scheduling & campaign optimization.",
    ctaLabel: "Visit Cyringe.ai",
    cardTitle: "Workflow Automation",
    perfMetric: "AI-First",
    statA: ["Auto", "Content & Copy"],
    statB: ["MSME", "Growth Engine"],
    pillars: ["AI Strategy", "Visual Creation", "Auto Publish"],
    mobileBrand: "cyringe.ai",
    mobileTitle: "Cyringe AI",
    mobileSubtitle: "AI Marketing Co-Pilot",
    mobileTask: "Generate & schedule campaign",
    mobileStatA: ["AI", "Creatives"],
    mobileStatB: ["24/7", "Scheduling"],
    mobileActivityTitle: "Strategy · Captions · Optimization",
  },
  {
    company: "ED Marketing",
    title: "Graphic Designer",
    location: "Mira Road",
    period: "2018 – 2020",
    tags: "Graphic Design · Print & Digital Collateral · Brand Assets",
    shortTags: "Design · Print · Digital",
    description:
      "Versatile Graphic Designer with a strong aesthetic sense and proficiency in industry-standard design tools.",
    navItems: ["Print", "Digital", "Outdoor", "Brand"],
    eyebrow: "PRINT, PACKAGING & DIGITAL COLLATERAL",
    showcaseTitle: "Versatile print and digital design built from the ground up.",
    showcaseBody:
      "Created brochures, outdoor hoardings, social campaigns, and brand collateral with attention to colour and composition.",
    ctaLabel: "Collateral",
    cardTitle: "Print & Digital",
    perfMetric: "+36%",
    statA: ["150+", "Layouts"],
    statB: ["22", "Launches"],
    pillars: ["Draft", "Proof", "Print"],
    mobileTitle: "Print & Digital",
    mobileSubtitle: "Press check done",
    mobileTask: "Final artwork ready",
    mobileStatA: ["CMYK", "Print"],
    mobileStatB: ["RGB", "Social"],
    mobileActivityTitle: "Activity this week",
  },
];

type WhyWorkItem = {
  num: string;
  badge: string;
  id: "speed" | "craft" | "nextgen";
  title: string;
  detail: string;
  highlights: [string, string];
};

const whyWorkWithMe: WhyWorkItem[] = [
  {
    num: "01",
    badge: "High Speed",
    id: "speed",
    title: "Rapid Project Delivery",
    detail: "Clear scoping and a focused process get new work moving fast, from first sketch to final files.",
    highlights: ["Agile Process", "Quick Turnaround"],
  },
  {
    num: "02",
    badge: "Craftsmanship",
    id: "craft",
    title: "Precision & Aesthetics",
    detail: "Meticulous design craftsmanship with full control over layouts, typography, and every interactive detail.",
    highlights: ["Pixel-Perfect", "Visual Excellence"],
  },
  {
    num: "03",
    badge: "Next-Gen",
    id: "nextgen",
    title: "Future-Proofed Designs",
    detail: "An approach that stays current with the latest tools and trends in interactive design and user experience.",
    highlights: ["Modern Tools", "Scalable Systems"],
  },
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
  { src: "/img-sliders/prime-nuts.jpg", title: "Prime Nuts", category: "Gourmet FMCG Campaign" },
];

type ServiceItem = {
  num: string;
  id: "brand" | "uiux" | "web" | "motion" | "strategy";
  title: string;
  bullets: string[];
};

const services: ServiceItem[] = [
  {
    num: "01",
    id: "brand",
    title: "Brand Identity",
    bullets: ["Brand Systems", "Brand Framework", "Brand Guidelines", "Visual Identity"],
  },
  {
    num: "02",
    id: "uiux",
    title: "UI/UX Design",
    bullets: ["Wireframing", "Prototyping", "User Research", "Design Systems"],
  },
  {
    num: "03",
    id: "web",
    title: "Web Design",
    bullets: ["Responsive Layouts", "Landing Pages", "Design Handoff", "CMS-ready Builds"],
  },
  {
    num: "04",
    id: "motion",
    title: "Motion & Video",
    bullets: ["Micro-interactions", "Motion Graphics", "Explainer Video", "Reels & Edits"],
  },
  {
    num: "05",
    id: "strategy",
    title: "Brand Strategy",
    bullets: ["Market Research", "Positioning", "Naming", "Brand Guidelines"],
  },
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
    <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C2F22E]/40 bg-[#C2F22E]/8 text-white transition-colors duration-300 group-hover:border-[#C2F22E] group-hover:bg-[#C2F22E]/20">
      <span className="transition-transform duration-300 ease-out group-hover:translate-x-[150%] group-hover:-translate-y-[150%]">
        <ArrowUpRight className="h-4 w-4 text-white/90" />
      </span>
      <span className="absolute -translate-x-[150%] translate-y-[150%] transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0">
        <ArrowUpRight className="h-4 w-4 text-[#C2F22E]" />
      </span>
    </span>
  );
}

function ServiceIllustration({ id }: { id: ServiceItem["id"] }) {
  if (id === "brand") {
    return (
      <svg viewBox="0 0 120 96" className="h-36 w-full max-w-[184px] drop-shadow-[0_0_20px_rgba(194,242,46,0.32)] sm:h-40" fill="none" aria-hidden="true">
        {/* Isometric cubes */}
        <polygon points="36,52 50,44 64,52 50,60" fill="#C2F22E" fillOpacity="0.24" stroke="#C2F22E" strokeWidth="1.3" />
        <polygon points="36,52 50,60 50,76 36,68" fill="#C2F22E" fillOpacity="0.4" stroke="#C2F22E" strokeWidth="1.3" />
        <polygon points="64,52 50,60 50,76 64,68" fill="#C2F22E" fillOpacity="0.16" stroke="#C2F22E" strokeWidth="1.3" />
        <polygon points="62,58 76,50 90,58 76,66" fill="#FFFFFF" fillOpacity="0.12" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
        <polygon points="62,58 76,66 76,82 62,74" fill="#FFFFFF" fillOpacity="0.08" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.2" />
        <polygon points="90,58 76,66 76,82 90,74" fill="#FFFFFF" fillOpacity="0.18" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
        {/* Bezier arch & handles */}
        <path d="M32 34 C44 16, 76 16, 88 34" stroke="#C2F22E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="28" y1="20" x2="92" y2="20" stroke="#C2F22E" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 2" />
        <circle cx="28" cy="20" r="2.5" fill="#C2F22E" />
        <circle cx="92" cy="20" r="2.5" fill="#C2F22E" />
        <rect x="57.5" y="17.5" width="5" height="5" rx="1" fill="#C2F22E" />
        {/* Pen nib */}
        <path d="M60 24 L70 43 L64 49 L56 49 L50 43 Z" fill="#1E201B" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.3" />
        <line x1="60" y1="24" x2="60" y2="39" stroke="#C2F22E" strokeWidth="1.3" />
        <circle cx="60" cy="40" r="2.2" fill="#C2F22E" />
      </svg>
    );
  }

  if (id === "uiux") {
    return (
      <svg viewBox="0 0 120 96" className="h-36 w-full max-w-[184px] drop-shadow-[0_0_20px_rgba(194,242,46,0.32)] sm:h-40" fill="none" aria-hidden="true">
        {/* Phone chassis */}
        <rect x="42" y="12" width="36" height="72" rx="7" fill="#1B1D18" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4" />
        <rect x="46" y="18" width="28" height="60" rx="4" fill="#23261F" stroke="#C2F22E" strokeOpacity="0.45" strokeWidth="1" />
        {/* Wireframe blocks inside */}
        <rect x="49" y="22" width="22" height="14" rx="2.5" fill="#C2F22E" fillOpacity="0.16" stroke="#C2F22E" strokeWidth="1.1" />
        <line x1="50" y1="23" x2="70" y2="35" stroke="#C2F22E" strokeOpacity="0.65" strokeWidth="0.9" />
        <line x1="70" y1="23" x2="50" y2="35" stroke="#C2F22E" strokeOpacity="0.65" strokeWidth="0.9" />
        <rect x="49" y="40" width="22" height="3.5" rx="1.5" fill="#FFFFFF" fillOpacity="0.4" />
        <rect x="49" y="47" width="15" height="3.5" rx="1.5" fill="#C2F22E" fillOpacity="0.6" />
        <rect x="49" y="55" width="10" height="14" rx="2" fill="#FFFFFF" fillOpacity="0.14" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />
        <rect x="61" y="55" width="10" height="14" rx="2" fill="#C2F22E" fillOpacity="0.16" stroke="#C2F22E" strokeOpacity="0.6" strokeWidth="1" />
        {/* Floating UI cards */}
        <rect x="20" y="44" width="28" height="20" rx="3.5" fill="#1C1E19" stroke="#C2F22E" strokeWidth="1.2" />
        <rect x="24" y="49" width="7" height="7" rx="1.5" fill="#C2F22E" fillOpacity="0.7" />
        <line x1="34" y1="51" x2="44" y2="51" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="34" y1="56" x2="42" y2="56" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.3" strokeLinecap="round" />
        <rect x="70" y="28" width="28" height="15" rx="3" fill="#1C1E19" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.2" />
        <line x1="75" y1="33.5" x2="93" y2="33.5" stroke="#C2F22E" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="75" y1="38" x2="87" y2="38" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "web") {
    return (
      <svg viewBox="0 0 120 96" className="h-36 w-full max-w-[184px] drop-shadow-[0_0_20px_rgba(194,242,46,0.32)] sm:h-40" fill="none" aria-hidden="true">
        {/* Desktop browser */}
        <rect x="18" y="18" width="72" height="54" rx="6" fill="#1B1D18" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4" />
        <line x1="18" y1="29" x2="90" y2="29" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.1" />
        <circle cx="25" cy="23.5" r="1.7" fill="#C2F22E" />
        <circle cx="31" cy="23.5" r="1.7" fill="#FFFFFF" fillOpacity="0.45" />
        <circle cx="37" cy="23.5" r="1.7" fill="#FFFFFF" fillOpacity="0.45" />
        <rect x="24" y="34" width="38" height="16" rx="2.5" fill="#C2F22E" fillOpacity="0.2" stroke="#C2F22E" strokeOpacity="0.7" strokeWidth="1.1" />
        <rect x="66" y="34" width="18" height="16" rx="2.5" fill="#FFFFFF" fillOpacity="0.1" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1" />
        <rect x="24" y="54" width="18" height="12" rx="2" fill="#C2F22E" fillOpacity="0.3" />
        <rect x="46" y="54" width="16" height="12" rx="2" fill="#FFFFFF" fillOpacity="0.12" />
        {/* Overlapping mobile screen */}
        <rect x="74" y="42" width="26" height="42" rx="5" fill="#181A16" stroke="#C2F22E" strokeWidth="1.3" />
        <rect x="78" y="48" width="18" height="10" rx="2" fill="#C2F22E" fillOpacity="0.28" />
        <rect x="78" y="62" width="18" height="12" rx="2" fill="#FFFFFF" fillOpacity="0.12" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="0.9" />
        <line x1="83" y1="79" x2="91" y2="79" stroke="#C2F22E" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === "motion") {
    return (
      <svg viewBox="0 0 120 96" className="h-36 w-full max-w-[184px] drop-shadow-[0_0_20px_rgba(194,242,46,0.32)] sm:h-40" fill="none" aria-hidden="true">
        {/* Filmstrip */}
        <rect x="18" y="24" width="66" height="44" rx="5" fill="#1B1D18" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.3" />
        <line x1="18" y1="32" x2="84" y2="32" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="18" y1="60" x2="84" y2="60" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1" />
        {[24, 34, 44, 54, 64, 74].map((x) => (
          <g key={x}>
            <rect x={x} y="26.5" width="4" height="3" rx="0.8" fill="#FFFFFF" fillOpacity="0.4" />
            <rect x={x} y="62.5" width="4" height="3" rx="0.8" fill="#FFFFFF" fillOpacity="0.4" />
          </g>
        ))}
        <rect x="33" y="35" width="36" height="22" rx="3" fill="#C2F22E" fillOpacity="0.18" stroke="#C2F22E" strokeOpacity="0.7" strokeWidth="1.1" />
        <polygon points="48,40 48,52 58,46" fill="#C2F22E" />
        {/* Circular motion arrow */}
        <path d="M58 14 A22 22 0 0 1 82 28" stroke="#C2F22E" strokeWidth="2" strokeLinecap="round" />
        <polygon points="84,22 86,32 76,29" fill="#C2F22E" />
        {/* Waveform badge */}
        <rect x="54" y="54" width="44" height="26" rx="4.5" fill="#181A16" stroke="#C2F22E" strokeWidth="1.3" />
        <polyline
          points="61,67 66,67 69,60 73,74 77,61 81,71 84,67 91,67"
          stroke="#C2F22E"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 96" className="h-36 w-full max-w-[184px] drop-shadow-[0_0_20px_rgba(194,242,46,0.32)] sm:h-40" fill="none" aria-hidden="true">
      {/* Positioning compass / target */}
      <circle cx="48" cy="46" r="27" fill="#1B1D18" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.3" />
      <circle cx="48" cy="46" r="17" fill="#C2F22E" fillOpacity="0.1" stroke="#C2F22E" strokeOpacity="0.65" strokeWidth="1.1" strokeDasharray="3 2.5" />
      <line x1="48" y1="15" x2="48" y2="77" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="17" y1="46" x2="79" y2="46" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
      {/* Compass diamond needle */}
      <polygon points="48,29 53.5,46 48,43 42.5,46" fill="#C2F22E" />
      <polygon points="48,63 53.5,46 48,49 42.5,46" fill="#FFFFFF" fillOpacity="0.35" />
      <circle cx="48" cy="46" r="2.6" fill="#181A16" stroke="#C2F22E" strokeWidth="1.4" />
      {/* Strategy trajectory card */}
      <rect x="56" y="42" width="46" height="38" rx="5.5" fill="#181A16" stroke="#C2F22E" strokeWidth="1.3" />
      <line x1="63" y1="71" x2="95" y2="71" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" strokeLinecap="round" />
      <polyline
        points="64,66 73,59 81,62 93,49"
        stroke="#C2F22E"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="88,48.5 94.5,47.5 93.5,54" fill="#C2F22E" />
      <circle cx="64" cy="66" r="2.1" fill="#C2F22E" />
      <circle cx="73" cy="59" r="2.1" fill="#C2F22E" />
      <circle cx="81" cy="62" r="2.1" fill="#C2F22E" />
    </svg>
  );
}

function CompanyBadge({ role, size = "md" }: { role: ExperienceRole; size?: "sm" | "md" }) {
  const isSharpsell = role.company === "Sharpsell.ai";
  const initials = role.company
    .split(/[\s&.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  if (size === "sm") {
    if (role.logo) {
      return (
        <span
          className={
            role.logoDarkBg
              ? "inline-flex items-center rounded-md bg-[#161a14] px-2 py-0.5"
              : "inline-flex items-center"
          }
        >
          <img
            src={role.logo}
            alt={role.company}
            className="h-3.5 w-auto max-w-[96px] object-contain sm:h-4 sm:max-w-[116px]"
          />
        </span>
      );
    }

    if (isSharpsell) {
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true">
          <path d="M16.5 4.5H9.2c-2.3 0-4 1.5-4 3.6 0 2 1.5 3.1 3.7 3.5l3.6.7c1.4.3 2.1.8 2.1 1.8 0 1.2-1.1 2-2.8 2H5.8v3.4h7.1c2.7 0 4.8-1.6 4.8-4.1 0-2.2-1.4-3.4-4-3.9l-3.4-.6c-1.3-.2-2-.7-2-1.6 0-1 .9-1.6 2.3-1.6h5.9V4.5Z" fill="#E83E58" />
        </svg>
      );
    }
    return (
      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-md bg-[#C2F22E] text-[7px] font-extrabold text-[#111711]">
        {initials}
      </span>
    );
  }

  if (role.logo) {
    return (
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full p-1.5 shadow-[0_0_24px_rgba(194,242,46,0.3)] ring-2 ${
          role.logoDarkBg ? "bg-[#141712] ring-[#C2F22E]/45" : "bg-white ring-[#C2F22E]/30"
        }`}
      >
        <img src={role.logo} alt="" className="h-full w-full object-contain" />
      </span>
    );
  }

  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_0_24px_rgba(194,242,46,0.3)] ring-2 ring-[#C2F22E]/30">
      <span className="font-display text-xs font-extrabold tracking-tight text-[#111711]">{initials}</span>
    </span>
  );
}

function RoleDevicesShowcase({ role }: { role: ExperienceRole }) {
  const brandLabel = role.company === "Sharpsell.ai" ? "SharpSell" : role.company;

  return (
    <div className="relative mx-auto w-full pb-4 pt-2 sm:pb-6 sm:pt-4">
      {/* Ambient lime spotlight glow beneath and behind floating devices */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[6%] bottom-1 h-28 rounded-full bg-[radial-gradient(ellipse_at_50%_60%,rgba(194,242,46,0.34),rgba(194,242,46,0.08)_55%,transparent_80%)] blur-2xl"
      />

      <div className="relative flex items-end justify-center sm:justify-start sm:pl-2 sm:pr-[16%]">
        {/* Floating 3D Perspective Tablet Frame */}
        <div
          className="relative w-full max-w-[540px] rounded-[18px] border border-white/25 bg-gradient-to-b from-[#2b3127] via-[#1b1f18] to-[#121510] p-[3px] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85),0_0_45px_-12px_rgba(194,242,46,0.28)] sm:rounded-[24px] sm:p-[4px] md:[transform:perspective(1200px)_rotateY(-7deg)_rotateX(3deg)]"
        >
          {/* Top-left sheen highlight */}
          <div className="pointer-events-none absolute -top-px left-8 h-[2px] w-28 bg-gradient-to-r from-transparent via-[#C2F22E]/80 to-transparent" />

          <div className="overflow-hidden rounded-[15px] bg-gradient-to-br from-[#fdfdfb] via-[#f6f8f2] to-[#ecf2e3] text-[#141a12] sm:rounded-[20px]">
            {/* Tablet Top Nav */}
            <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-2.5 sm:px-6 sm:py-3.5">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <CompanyBadge role={role} size="sm" />
                {!role.logo && (
                  <span className="font-display text-[10px] font-bold tracking-tight text-[#141a12] sm:text-xs">
                    {brandLabel}
                  </span>
                )}
              </div>

              <div className="hidden items-center gap-3.5 text-[7px] font-medium text-black/50 sm:flex">
                {role.navItems.map((navLabel) => (
                  <span key={navLabel}>{navLabel}</span>
                ))}
                <span className="h-4 w-4 rounded-full bg-gradient-to-tr from-[#C2F22E] to-emerald-600 p-[1px]">
                  <span className="flex h-full w-full items-center justify-center rounded-full bg-[#1a2216] text-[6px] font-bold text-white">
                    HN
                  </span>
                </span>
              </div>
            </div>

            {/* Tablet Main Body */}
            <div className="grid grid-cols-1 gap-3 px-4 py-3.5 sm:grid-cols-[1.15fr_0.85fr] sm:items-center sm:gap-4 sm:px-6 sm:py-5">
              <div>
                <p className="text-[6px] font-bold uppercase tracking-[0.14em] text-emerald-700/80 sm:text-[7px]">
                  {role.eyebrow}
                </p>
                <h4 className="mt-1.5 font-display text-[13px] font-extrabold leading-[1.1] tracking-tight text-[#111710] sm:text-[18px]">
                  {role.showcaseTitle}
                </h4>
                <p className="mt-1.5 text-[7px] leading-relaxed text-black/60 sm:text-[8.5px]">
                  {role.showcaseBody}
                </p>
                {role.href ? (
                  <a
                    href={role.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#C2F22E] px-3 py-1 text-[7px] font-bold text-[#111710] shadow-[0_6px_16px_rgba(194,242,46,0.45)] transition-transform hover:scale-105 sm:mt-3.5 sm:px-3.5 sm:py-1.5 sm:text-[8px]"
                  >
                    {role.ctaLabel} <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#C2F22E] px-3 py-1 text-[7px] font-bold text-[#111710] shadow-[0_6px_16px_rgba(194,242,46,0.45)] sm:mt-3.5 sm:px-3.5 sm:py-1.5 sm:text-[8px]">
                    {role.ctaLabel} <span>→</span>
                  </span>
                )}
              </div>

              {/* Embedded Analytics Card */}
              <div className="rounded-xl border border-black/[0.06] bg-white/95 p-2.5 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.08)] sm:rounded-2xl sm:p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[7px] font-semibold text-[#182015] sm:text-[8px]">
                    {role.cardTitle}
                  </span>
                  <span className="rounded-full bg-[#dcfce7] px-1.5 py-0.5 text-[6px] font-bold text-emerald-700 sm:text-[6.5px]">
                    ↑ {role.perfMetric}
                  </span>
                </div>

                <svg viewBox="0 0 120 46" className="mt-1.5 h-8 w-full sm:mt-2 sm:h-11" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="tabletChartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#A3E635" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#A3E635" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 38 C20 34, 30 22, 46 25 C62 28, 72 13, 88 16 C100 18, 108 8, 116 6 L116 44 L4 44 Z"
                    fill="url(#tabletChartFill)"
                  />
                  <path
                    d="M4 38 C20 34, 30 22, 46 25 C62 28, 72 13, 88 16 C100 18, 108 8, 116 6"
                    stroke="#9BD81D"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="mt-1.5 grid grid-cols-2 gap-1.5 border-t border-black/[0.06] pt-1.5 sm:pt-2">
                  <div className="rounded-lg bg-[#f8faf5] px-2 py-1">
                    <p className="font-display text-[10px] font-bold text-[#141a12] sm:text-xs">{role.statA[0]}</p>
                    <p className="text-[6px] text-black/50 sm:text-[6.5px]">{role.statA[1]}</p>
                  </div>
                  <div className="rounded-lg bg-[#f8faf5] px-2 py-1">
                    <p className="font-display text-[10px] font-bold text-[#141a12] sm:text-xs">{role.statB[0]}</p>
                    <p className="text-[6px] text-black/50 sm:text-[6.5px]">{role.statB[1]}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Stage Progress Bars */}
            <div className="border-t border-black/[0.06] bg-white/60 px-4 py-2 sm:px-6 sm:py-2.5">
              <div className="grid grid-cols-3 gap-2 text-[6.5px] font-semibold text-black/60 sm:gap-3 sm:text-[7.5px]">
                <div>
                  <span>{role.pillars[0]}</span>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-gradient-to-r from-[#8b7cf6] to-[#a78bfa]" />
                </div>
                <div>
                  <span>{role.pillars[1]}</span>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-gradient-to-r from-[#9bd81d] to-[#C2F22E]" />
                </div>
                <div>
                  <span>{role.pillars[2]}</span>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-gradient-to-r from-[#f59e0b] to-[#fbbf24]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating 3D Perspective Smartphone overlapping bottom-right */}
        <div
          className="relative z-10 -ml-10 mb-[-6px] hidden w-[150px] shrink-0 sm:block lg:absolute lg:-bottom-1 lg:right-0 lg:ml-0 lg:w-[175px]"
        >
          {/* Floating Lime Accent Sparks */}
          <svg
            viewBox="0 0 32 24"
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -top-6 h-5 w-7 text-[#C2F22E]"
            fill="none"
          >
            <path d="M5 17 L9 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M14 15 L20 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M21 19 L29 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>

          <div className="rounded-[22px] border-[3px] border-[#1f241c] bg-gradient-to-br from-white via-[#f9faf6] to-[#eef3e6] p-2.5 text-[#141a12] shadow-[-16px_22px_50px_rgba(0,0,0,0.8),0_0_28px_rgba(194,242,46,0.22)] ring-1 ring-white/25 lg:[transform:perspective(1000px)_rotateY(-10deg)_rotateX(3deg)]">
            <div className="flex items-center justify-between px-0.5 pt-0.5">
              <div className="flex items-center gap-1">
                {role.logo ? (
                  <span
                    className={
                      role.logoDarkBg
                        ? "inline-flex items-center rounded bg-[#161a14] px-1.5 py-0.5"
                        : "inline-flex items-center"
                    }
                  >
                    <img
                      src={role.logo}
                      alt={role.company}
                      className="h-3 w-auto max-w-[74px] object-contain"
                    />
                  </span>
                ) : (
                  <>
                    <CompanyBadge role={role} size="sm" />
                    <span className="font-display text-[8px] font-bold tracking-tight">
                      {role.mobileBrand ?? brandLabel}
                    </span>
                  </>
                )}
              </div>
              <span className="text-[9px] leading-none text-black/55" aria-hidden="true">≡</span>
            </div>

            <div className="mt-2.5 px-0.5">
              <h5 className="font-display text-[11px] font-extrabold leading-tight text-[#141a12]">
                {role.mobileTitle}
              </h5>
              <p className="mt-0.5 text-[7px] text-black/50">{role.mobileSubtitle}</p>

              <div className="mt-2 flex items-center justify-between rounded-lg bg-[#e8f5cf] px-2 py-1.5 text-[7px] font-semibold text-[#1a2810]">
                <span className="flex items-center gap-1 truncate">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7cb518]" aria-hidden="true" />
                  <span className="truncate">{role.mobileTask}</span>
                </span>
                <span className="text-black/45" aria-hidden="true">›</span>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <div className="rounded-lg border border-black/[0.06] bg-white px-2 py-1.5 shadow-sm">
                  <p className="font-display text-[11px] font-bold leading-none text-[#141a12]">
                    {role.mobileStatA[0]}
                  </p>
                  <p className="mt-0.5 text-[6.5px] text-black/50">{role.mobileStatA[1]}</p>
                </div>
                <div className="rounded-lg border border-black/[0.06] bg-white px-2 py-1.5 shadow-sm">
                  <p className="font-display text-[11px] font-bold leading-none text-[#141a12]">
                    {role.mobileStatB[0]}
                  </p>
                  <p className="mt-0.5 text-[6.5px] text-black/50">{role.mobileStatB[1]}</p>
                </div>
              </div>

              <div className="mt-2 rounded-lg bg-[#edf7dc] p-2">
                <p className="truncate text-[6px] font-semibold text-emerald-800">{role.mobileActivityTitle}</p>
                <svg viewBox="0 0 84 22" className="mt-1 h-4 w-full" fill="none" aria-hidden="true">
                  <path
                    d="M3 18 C18 16, 28 11, 44 13 C58 14, 70 6, 81 3"
                    stroke="#65a30d"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="mt-2 flex justify-end">
                {role.href ? (
                  <a
                    href={role.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${brandLabel}`}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C2F22E] text-xs font-bold text-[#111710] shadow-[0_6px_14px_rgba(194,242,46,0.5)] transition-transform hover:scale-110"
                  >
                    →
                  </a>
                ) : (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C2F22E] text-xs font-bold text-[#111710] shadow-[0_6px_14px_rgba(194,242,46,0.5)]">
                    →
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoleCalloutCard({ role, index }: { role: ExperienceRole; index: number }) {
  const num = `0${index + 1}`;

  return (
    <div className="relative rounded-2xl border border-[#C2F22E]/45 bg-[#0c100a]/90 px-4 py-3.5 shadow-[0_0_32px_rgba(194,242,46,0.12),inset_0_1px_0_rgba(194,242,46,0.18)] backdrop-blur-md sm:px-7 sm:py-6">
      <div className="grid grid-cols-1 items-center gap-3.5 sm:grid-cols-[1fr_auto] sm:gap-5">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C2F22E] sm:text-[11px]">
            Role — {num}
          </p>
          <h3 className="mt-1 font-display text-sm font-extrabold uppercase tracking-tight text-white sm:mt-1.5 sm:text-[1.45rem]">
            {role.title}
          </h3>
          <p className="mt-1.5 max-w-2xl text-[11px] leading-relaxed text-white/65 sm:mt-2 sm:text-sm">
            {role.description}
          </p>
        </div>

        <div className="flex items-center gap-2.5 border-t border-white/12 pt-3 sm:flex-col sm:justify-center sm:gap-3 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
          <Clapperboard
            className="h-5 w-5 shrink-0 text-[#C2F22E] drop-shadow-[0_0_12px_rgba(194,242,46,0.45)] sm:h-7 sm:w-7"
            strokeWidth={1.7}
            aria-hidden="true"
          />
          <span className="whitespace-nowrap text-[11px] font-medium tracking-wide text-white/75 sm:text-xs">
            {role.shortTags}
          </span>
        </div>
      </div>
    </div>
  );
}

function SelectedWork() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const previewParallax = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section
      ref={sectionRef}
      id="selected-work"
      className="relative w-full overflow-hidden px-3.5 py-8 text-white sm:px-8 sm:py-24 lg:px-12"
    >
      {/* Subtle right-side emerald-lime atmospheric aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_45%,rgba(194,242,46,0.14),rgba(194,242,46,0.03)_42%,transparent_72%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-start gap-5 sm:gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:items-center lg:gap-12">
        {/* Left Timeline Column */}
        <div>
          <span className="inline-flex items-center rounded-full border border-[#C2F22E]/45 bg-[#C2F22E]/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2F22E] sm:px-4 sm:py-1.5 sm:text-[11px]">
            Career Timeline
          </span>

          <h2 className="mt-3 font-display text-2xl font-bold leading-[1.04] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-[3.35rem]">
            My Work
            <br />
            <span className="relative inline-block text-[#C2F22E]">
              Experience
              <svg
                viewBox="0 0 240 20"
                aria-hidden="true"
                className="mt-0.5 block h-2.5 w-[108%] -translate-x-1 overflow-visible sm:h-3.5"
                fill="none"
              >
                <path
                  d="M4 12 C62 3, 152 2, 234 9"
                  stroke="#C2F22E"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M66 16 C118 11, 168 10, 206 13"
                  stroke="#C2F22E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>
            </span>
          </h2>

          <ul className="relative mt-5 flex flex-col gap-3 sm:mt-10 sm:gap-5">
            {/* Vertical Timeline Rail aligned with 40px badge center (20px) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-[19.5px] top-5 w-px bg-white/18"
            />

            {experience.map((role, index) => {
              const isActive = active === index;
              return (
                <li
                  key={`${role.company}-${index}`}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => setActive(index)}
                  aria-current={isActive ? "step" : undefined}
                  className="relative cursor-pointer pl-12 transition-opacity duration-200 sm:pl-14"
                >
                  {isActive ? (
                    <span className="absolute left-0 top-0.5 z-10">
                      <CompanyBadge role={role} />
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute left-[15px] top-1.5 z-10 h-2.5 w-2.5 rounded-full border border-white/40 bg-[#0d100c] transition-colors hover:border-[#C2F22E]"
                    />
                  )}

                  <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                    <h3
                      className={`font-display leading-tight transition-colors duration-200 ${
                        isActive
                          ? "text-base font-bold text-white sm:text-2xl"
                          : "text-sm font-medium text-white/75 hover:text-white sm:text-lg"
                      }`}
                    >
                      {role.href ? (
                        <a
                          href={role.href}
                          target="_blank"
                          rel="noreferrer"
                          className="underline-offset-4 hover:underline"
                        >
                          {role.company}
                        </a>
                      ) : (
                        role.company
                      )}
                    </h3>
                    {isActive && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C2F22E]/40 bg-[#C2F22E]/12 px-2.5 py-0.5 text-[10px] font-semibold text-[#C2F22E]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C2F22E]" aria-hidden="true" />
                        Active
                      </span>
                    )}
                  </div>

                  <p className={`mt-0.5 text-xs sm:text-sm ${isActive ? "text-white/85" : "text-white/45"}`}>
                    {role.title}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Floating Devices + Bottom Role Callout */}
        <div aria-live="polite" className="relative flex w-full flex-col gap-5">
          <AnimatePresence mode="wait">
            <m.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: EASE }}
              className="flex flex-col gap-5"
            >
              <m.div style={{ y: previewParallax }}>
                <RoleDevicesShowcase role={experience[active]} />
              </m.div>
              <RoleCalloutCard role={experience[active]} index={active} />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function WhyWorkIllustration({ id }: { id: WhyWorkItem["id"] }) {
  if (id === "speed") {
    return (
      <svg
        viewBox="0 0 180 120"
        className="h-28 w-44 drop-shadow-[0_0_22px_rgba(194,242,46,0.3)] sm:h-32 sm:w-48"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rocketBody" x1="60" y1="22" x2="116" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#D4DCD2" />
            <stop offset="100%" stopColor="#5C665A" />
          </linearGradient>
          <linearGradient id="rocketFlame" x1="56" y1="88" x2="72" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C2F22E" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#C2F22E" />
            <stop offset="100%" stopColor="#F7FEE7" />
          </linearGradient>
        </defs>
        {/* Dynamic speed arcs */}
        <path d="M52 54 A40 40 0 0 1 88 18" stroke="#C2F22E" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
        <polygon points="86,14 93,18 87,23" fill="#C2F22E" />
        <path d="M96 96 A38 38 0 0 0 126 60" stroke="#C2F22E" strokeOpacity="0.85" strokeWidth="2" strokeLinecap="round" />
        <polygon points="121,63 126,54 131,64" fill="#C2F22E" />
        {/* Rocket tilted 45 deg up-right */}
        <g transform="translate(90 58) rotate(45)">
          {/* Flame */}
          <path d="M-7 22 C-9 34, -2 44, 0 48 C2 44, 9 34, 7 22 Z" fill="url(#rocketFlame)" />
          {/* Left & right fins */}
          <path d="M-12 6 L-22 22 L-10 19 Z" fill="#84CC16" stroke="#C2F22E" strokeWidth="1" />
          <path d="M12 6 L22 22 L10 19 Z" fill="#84CC16" stroke="#C2F22E" strokeWidth="1" />
          {/* Exhaust nozzle */}
          <rect x="-7" y="18" width="14" height="5" rx="1.5" fill="#3F473E" />
          {/* Hull */}
          <path d="M0 -34 C13 -18, 14 4, 11 19 L-11 19 C-14 4, -13 -18, 0 -34 Z" fill="url(#rocketBody)" />
          {/* Lime nose cone */}
          <path d="M0 -34 C6.5 -26, 9.5 -17, 10.5 -11 L-10.5 -11 C-9.5 -17, -6.5 -26, 0 -34 Z" fill="#C2F22E" />
          {/* Viewport */}
          <circle cx="0" cy="0" r="6.5" fill="#182019" stroke="#C2F22E" strokeWidth="1.5" />
          <circle cx="-1.8" cy="-1.8" r="2" fill="#FFFFFF" fillOpacity="0.7" />
        </g>
        {/* Speed sparks */}
        <circle cx="48" cy="84" r="2" fill="#C2F22E" fillOpacity="0.7" />
        <circle cx="132" cy="30" r="1.6" fill="#C2F22E" fillOpacity="0.8" />
      </svg>
    );
  }

  if (id === "craft") {
    return (
      <svg
        viewBox="0 0 180 120"
        className="h-28 w-44 drop-shadow-[0_0_22px_rgba(194,242,46,0.3)] sm:h-32 sm:w-48"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="prismFace" x1="66" y1="30" x2="114" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7FEE7" />
            <stop offset="45%" stopColor="#C2F22E" />
            <stop offset="100%" stopColor="#4D7C0F" />
          </linearGradient>
        </defs>
        {/* Vector bounding frame with anchor handles */}
        <rect x="54" y="24" width="72" height="72" stroke="#C2F22E" strokeOpacity="0.48" strokeWidth="1.1" />
        <rect x="51" y="21" width="6" height="6" rx="1" fill="#C2F22E" />
        <rect x="123" y="21" width="6" height="6" rx="1" fill="#C2F22E" />
        <rect x="51" y="93" width="6" height="6" rx="1" fill="#C2F22E" />
        <rect x="123" y="93" width="6" height="6" rx="1" fill="#C2F22E" />
        {/* Bezier curve with control handles */}
        <path d="M40 60 C40 30, 74 16, 108 26" stroke="#C2F22E" strokeOpacity="0.85" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M140 60 C140 90, 106 104, 72 94" stroke="#C2F22E" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="40" cy="60" r="3" fill="#141713" stroke="#C2F22E" strokeWidth="1.5" />
        <circle cx="140" cy="60" r="3" fill="#141713" stroke="#C2F22E" strokeWidth="1.5" />
        {/* Precision faceted vector diamond centerpiece */}
        <polygon points="90,32 114,56 90,88 66,56" fill="url(#prismFace)" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.1" />
        <polygon points="90,32 103,56 90,88 77,56" fill="#FFFFFF" fillOpacity="0.22" />
        <line x1="66" y1="56" x2="114" y2="56" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" />
        {/* Alignment ticks */}
        <line x1="90" y1="12" x2="90" y2="21" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
        <line x1="90" y1="99" x2="90" y2="108" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 120"
      className="h-28 w-44 drop-shadow-[0_0_22px_rgba(194,242,46,0.3)] sm:h-32 sm:w-48"
      fill="none"
      aria-hidden="true"
    >
      {/* Left & Right circuit lines + chevrons */}
      <path d="M24 44 L44 44 L54 54" stroke="#C2F22E" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M24 76 L44 76 L54 66" stroke="#C2F22E" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M156 44 L136 44 L126 54" stroke="#C2F22E" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M156 76 L136 76 L126 66" stroke="#C2F22E" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="24" cy="44" r="2.2" fill="#C2F22E" />
      <circle cx="24" cy="76" r="2.2" fill="#C2F22E" />
      <circle cx="156" cy="44" r="2.2" fill="#C2F22E" />
      <circle cx="156" cy="76" r="2.2" fill="#C2F22E" />
      {/* Direction chevrons */}
      <path d="M32 56 L36 60 L32 64 M39 56 L43 60 L39 64" stroke="#C2F22E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M137 56 L141 60 L137 64 M144 56 L148 60 L144 64" stroke="#C2F22E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Central wireframe energy orb */}
      <circle cx="90" cy="60" r="30" fill="#182017" stroke="#C2F22E" strokeOpacity="0.7" strokeWidth="1.5" />
      <ellipse cx="90" cy="60" rx="30" ry="12" stroke="#C2F22E" strokeOpacity="0.35" strokeWidth="1" transform="rotate(-22 90 60)" />
      <ellipse cx="90" cy="60" rx="14" ry="30" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1" />
      {/* Orbiting nodes */}
      <circle cx="66" cy="42" r="2.6" fill="#C2F22E" />
      <circle cx="116" cy="76" r="2.6" fill="#C2F22E" />
      {/* Center lightning bolt */}
      <polygon
        points="93,40 80,62 90,62 86,80 100,57 90,57"
        fill="#C2F22E"
        stroke="#F7FEE7"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhyWorkWithMe() {
  return (
    <section
      id="work-with-me"
      className="relative isolate px-3.5 py-8 text-white sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="relative mx-auto max-w-[1400px]">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#C2F22E]/35 bg-[#C2F22E]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2F22E] sm:px-4 sm:py-1.5 sm:text-[11px]">
            Why Work With Me
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold leading-[1.06] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-6xl">
            Why <span className="text-[#C2F22E]">Work With Me?</span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs text-white/60 sm:mt-4 sm:text-base">
            Fast-track your digital projects with a streamlined, design-driven approach.
          </p>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-14 sm:gap-5 md:grid-cols-3 lg:gap-6">
          {whyWorkWithMe.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className="h-full">
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#141713]/92 p-4 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C2F22E]/50 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_38%,rgba(194,242,46,0.16)_0%,rgba(217,217,217,0)_100%)]"
                />

                {/* Top row: Lime number pill & category tag */}
                <div className="relative flex items-center justify-between gap-2">
                  <span className="inline-flex h-6 min-w-[1.85rem] items-center justify-center rounded-lg bg-[#C2F22E] px-1.5 text-[11px] font-extrabold text-[#111111] shadow-[0_0_16px_rgba(194,242,46,0.35)] sm:h-8 sm:min-w-[2.25rem] sm:px-2 sm:text-xs">
                    {item.num}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/65 sm:px-3 sm:py-1 sm:text-[10px]">
                    {item.badge}
                  </span>
                </div>

                {/* Center vector illustration */}
                <div className="relative my-2 flex scale-75 items-center justify-center sm:my-7 sm:scale-100">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-20 w-20 rounded-full bg-[#C2F22E]/15 blur-2xl sm:h-28 sm:w-28"
                  />
                  <WhyWorkIllustration id={item.id} />
                </div>

                {/* Text & checklist footer */}
                <div className="relative">
                  <h3 className="font-display text-base font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-white/65 sm:mt-2.5 sm:text-sm">
                    {item.detail}
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/10 pt-3 text-[11px] text-white/75 sm:mt-6 sm:gap-x-4 sm:gap-y-2 sm:pt-4 sm:text-xs">
                    {item.highlights.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1.5">
                        <Check className="h-3 w-3 text-[#C2F22E] sm:h-3.5 sm:w-3.5" strokeWidth={2.5} aria-hidden="true" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <LogoCloudSwap className="relative z-10 px-0 pb-0 pt-8 sm:pt-20" />
      <div className="relative z-10 mx-auto max-w-[1400px] pt-8 sm:pt-20">
        <BannerSlider items={bannerSliderItems} />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" aria-labelledby="audience-heading" className="relative text-white">
      <div className="px-3.5 pt-8 pb-6 sm:px-8 sm:pt-20 sm:pb-16 lg:px-12">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_1fr] items-center gap-3 sm:gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:gap-12">
          <Reveal>
            <p className="mb-1.5 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#C2F22E] sm:mb-4 sm:text-sm sm:tracking-[0.2em]">
              Product &amp; Brand Designer
            </p>
            <h2
              id="audience-heading"
              className="max-w-[780px] font-display text-[clamp(1.2rem,5.2vw,6.1rem)] font-bold leading-[0.98] tracking-[-0.045em]"
            >
              <span className="block">Design That</span>
              <span className="block">Speaks</span>
              <span className="block text-[#C2F22E]">to Your Audience</span>
            </h2>
            <p className="mt-2 max-w-[540px] text-[10px] leading-snug text-white/70 sm:mt-7 sm:text-lg sm:leading-[1.65]">
              I create brand identities, motion graphics, and digital experiences that help brands connect with the people they want to reach.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:mt-9 sm:gap-4">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1 rounded-full bg-[#C2F22E] px-3 py-1.5 text-[10px] font-semibold text-[#111210] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#b8e632] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
              >
                View Work <span aria-hidden="true">→</span>
              </Link>
              <a
                href="#portfolio-contact"
                className="inline-flex items-center rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-[10px] font-medium text-white transition-colors duration-200 hover:border-[#C2F22E] hover:text-[#C2F22E] sm:px-7 sm:py-3.5 sm:text-base"
              >
                Let&apos;s Collaborate
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative mx-auto h-[185px] w-full max-w-[760px] sm:h-[420px] lg:h-[540px] xl:h-[600px]">
              <Link
                href="/portfolio/khelo-fantasy"
                aria-label="View Khelo Fantasy Live project"
                className="group absolute left-0 top-0 z-10 aspect-square w-[55%] overflow-hidden rounded-2xl border border-white/15 shadow-2xl transition-transform duration-300 hover:z-30 hover:scale-[1.03]"
              >
                <Image
                  src="/projects/khelo-fantasy/gallery/image-01.jpg"
                  alt="Khelo Fantasy Live campaign visual"
                  fill
                  sizes="(max-width: 1024px) 60vw, 440px"
                  className="object-cover"
                />
              </Link>

              <Link
                href="/portfolio/amg"
                aria-label="View Mercedes-AMG project"
                className="group absolute right-0 top-[9%] z-0 aspect-[1.05/1] w-[60%] overflow-hidden rounded-2xl border border-white/15 shadow-2xl transition-transform duration-300 hover:z-30 hover:scale-[1.03]"
              >
                <Image
                  src="/projects/amg/gallery/amgperformancecentermumbai_1660972921_2908774145010566318_11335775649.jpg"
                  alt="Mercedes-AMG campaign visual"
                  fill
                  sizes="(max-width: 1024px) 64vw, 480px"
                  className="object-cover"
                />
              </Link>

              <Link
                href="/portfolio/olivia"
                aria-label="View Olivia Beauty project"
                className="group absolute bottom-0 left-[30%] z-20 aspect-[16/10] w-[57%] overflow-hidden rounded-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:z-30 hover:scale-[1.03]"
              >
                <Image
                  src="/projects/olivia/gallery/image-01.jpg"
                  alt="Olivia Beauty campaign visual"
                  fill
                  sizes="(max-width: 1024px) 62vw, 450px"
                  className="object-cover"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Core Capabilities & Expertise 5-card grid */}
      <div className="relative mx-auto max-w-[1400px] px-3.5 pt-4 pb-8 sm:px-8 sm:pt-12 sm:pb-20 lg:px-12">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C2F22E]/35 bg-[#C2F22E]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2F22E] sm:px-4 sm:py-1.5 sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C2F22E]" aria-hidden="true" />
            Services
          </span>
          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl">
            Core Capabilities <span className="text-[#C2F22E]">&amp; Expertise</span>
          </h3>
          <p className="mt-2 text-xs text-white/60 sm:mt-3 sm:text-base">
            Crafting digital experiences across brand, strategy, product, web, and motion.
          </p>
        </Reveal>

        <div className="relative mt-6 grid grid-cols-2 gap-2.5 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5 xl:gap-5">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06} className="h-full [&:last-child]:col-span-2 sm:[&:last-child]:col-span-1">
              <a
                href="#portfolio-contact"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#161714]/90 p-3.5 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C2F22E]/50 sm:p-7 xl:p-5 2xl:p-6"
              >
                <div
                  aria-hidden="true"
                  className="radial-mask-bg-fill pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_40%,rgba(194,242,46,0.22)_0%,rgba(217,217,217,0)_100%)]"
                />

                <div className="relative flex items-center justify-between">
                  <span className="font-display text-xs font-semibold tracking-wider text-[#C2F22E] sm:text-sm">
                    {service.num}
                  </span>
                  <ArrowBadge />
                </div>

                <div className="relative my-2 flex scale-[0.72] items-center justify-center sm:my-7 sm:scale-100">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-20 w-20 rounded-full bg-[#C2F22E]/18 blur-2xl transition-opacity duration-300 group-hover:opacity-100 sm:h-32 sm:w-32"
                  />
                  <ServiceIllustration id={service.id} />
                </div>

                <div className="relative">
                  <h4 className="font-display text-sm font-bold text-white sm:text-2xl">
                    {service.title}
                  </h4>
                  <ul className="mt-2 space-y-1 sm:mt-4 sm:space-y-2.5">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-1.5 text-[11px] text-white/80 sm:gap-2.5 sm:text-sm">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-[#C2F22E] sm:h-1.5 sm:w-1.5" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CertificatePreview({ item }: { item: CertificationItem }) {
  if (item.id === "linkedin") {
    return (
      <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-lg border border-[#BBD6F2] bg-gradient-to-br from-[#EAF3FD] via-[#FFFFFF] to-[#D4E7FA] p-2 text-[#111827] shadow-inner sm:rounded-xl sm:p-3.5 xl:p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rotate-12 rounded-3xl bg-[#0A66C2]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-8 h-24 w-24 -rotate-12 rounded-full bg-[#0A66C2]/10"
        />
        <div className="relative flex items-center justify-between gap-1">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-[#0A66C2] text-[7px] font-extrabold text-white sm:h-5 sm:w-5 sm:text-[10px]">
              in
            </span>
            <span className="text-[7px] font-semibold uppercase tracking-[0.08em] text-[#0A66C2] sm:text-[9px] sm:tracking-[0.12em] xl:text-[10px]">
              Marketing Labs
            </span>
          </div>
          <span className="hidden text-[8px] font-medium uppercase tracking-wider text-slate-500 sm:inline xl:text-[9px]">
            Certificate
          </span>
        </div>

        <div className="relative my-auto py-0.5 text-center sm:py-1.5">
          <p className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:text-[9px] sm:tracking-[0.18em]">
            Presented to
          </p>
          <p className="mt-0.5 font-display text-[11px] font-bold tracking-tight text-slate-900 sm:text-base xl:text-lg">
            Harshad Nimble
          </p>
          <p className="mx-auto mt-0.5 line-clamp-2 max-w-[24ch] text-[7.5px] font-medium leading-tight text-[#0A66C2] sm:mt-1 sm:text-[10px] sm:leading-snug xl:text-[11px]">
            {item.name}
          </p>
        </div>

        <div className="relative flex items-center justify-between gap-1.5 border-t border-slate-200/80 pt-1 text-[6.5px] text-slate-500 sm:gap-2 sm:pt-2 sm:text-[9px]">
          <span className="shrink-0">{item.date}</span>
          <span className="truncate font-mono">ID: {item.credentialId}</span>
        </div>
      </div>
    );
  }

  if (item.id === "hubspot") {
    return (
      <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] p-2 text-[#2D3E50] shadow-inner sm:rounded-xl sm:p-3.5 xl:p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 rounded-md border border-[#FF7A59]/30 sm:inset-2 sm:rounded-lg"
        />
        <div className="relative flex items-center justify-between gap-1 px-0.5 pt-0.5 sm:gap-1.5 sm:px-1">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#FF7A59] text-white sm:h-5 sm:w-5">
              <Award className="h-2 w-2 sm:h-3 sm:w-3" aria-hidden="true" />
            </span>
            <span className="text-[7px] font-bold tracking-wide text-[#2D3E50] sm:text-[9px] xl:text-[10px]">
              HubSpot Academy
            </span>
          </div>
          <span className="hidden rounded-full bg-[#FF7A59]/12 px-1.5 py-0.5 text-[9px] font-semibold text-[#FF5C35] sm:inline">
            Certified
          </span>
        </div>

        <div className="relative my-auto px-1 py-0.5 text-center sm:px-1.5 sm:py-1.5">
          <p className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:text-[9px] sm:tracking-[0.18em]">
            This certifies that
          </p>
          <p className="mt-0.5 font-display text-[11px] font-bold tracking-tight text-[#2D3E50] sm:text-base xl:text-lg">
            Harshad Nimble
          </p>
          <p className="mt-0.5 line-clamp-2 text-[7.5px] font-semibold leading-tight text-[#FF5C35] sm:mt-1 sm:text-[10px] xl:text-[11px]">
            {item.name}
          </p>
        </div>

        <div className="relative flex items-center justify-between gap-1.5 px-0.5 pb-0.5 text-[6.5px] text-slate-500 sm:gap-2 sm:px-1 sm:text-[9px]">
          <span className="shrink-0">{item.date}</span>
          <span className="truncate font-mono">ID: {item.credentialId}</span>
        </div>
      </div>
    );
  }

  if (item.id === "apple") {
    return (
      <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-lg border border-zinc-200 bg-gradient-to-b from-[#FFFFFF] to-[#F4F4F5] p-2 text-zinc-900 shadow-inner sm:rounded-xl sm:p-3.5 xl:p-4">
        <div className="relative flex items-center justify-between gap-1 sm:gap-1.5">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0 fill-zinc-900 sm:h-4 sm:w-4" aria-hidden="true">
              <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
            </svg>
            <span className="text-[7.5px] font-semibold tracking-tight text-zinc-900 sm:text-[10px]">
              Apple Ads
            </span>
          </div>
          <span className="hidden text-[8px] font-medium uppercase tracking-wider text-zinc-400 sm:inline xl:text-[9px]">
            Credential
          </span>
        </div>

        <div className="relative my-auto py-0.5 text-center sm:py-1.5">
          <p className="text-[6.5px] font-medium uppercase tracking-[0.14em] text-zinc-400 sm:text-[8px] sm:tracking-[0.18em] xl:text-[9px]">
            Certificate of Achievement
          </p>
          <p className="mt-0.5 font-display text-[11px] font-bold tracking-tight text-zinc-950 sm:text-base xl:text-lg">
            Harshad Nimble
          </p>
          <p className="mt-0.5 line-clamp-2 text-[7.5px] font-medium leading-tight text-zinc-600 sm:mt-1 sm:text-[10px] xl:text-[11px]">
            {item.name}
          </p>
        </div>

        <div className="relative flex items-center justify-between gap-1.5 border-t border-zinc-200 pt-1 text-[6.5px] text-zinc-500 sm:gap-2 sm:pt-2 sm:text-[9px]">
          <span className="shrink-0">{item.date}</span>
          <span className="truncate font-mono">ID: {item.credentialId}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-white p-2 text-slate-900 shadow-inner sm:rounded-xl sm:p-3.5 xl:p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex h-1 sm:h-1.5"
      >
        <span className="flex-1 bg-[#4285F4]" />
        <span className="flex-1 bg-[#EA4335]" />
        <span className="flex-1 bg-[#FBBC05]" />
        <span className="flex-1 bg-[#34A853]" />
      </div>
      <div className="relative flex items-center justify-between gap-1 pt-0.5 sm:gap-1.5 sm:pt-1">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#34A853]/12 text-[7px] font-extrabold text-[#34A853] sm:h-5 sm:w-5 sm:text-[10px]">
            G
          </span>
          <span className="text-[7px] font-semibold tracking-wide text-slate-700 sm:text-[9px] xl:text-[10px]">
            Google Digital Garage
          </span>
        </div>
        <span className="hidden rounded-full bg-[#34A853]/12 px-1.5 py-0.5 text-[9px] font-semibold text-[#188038] sm:inline">
          Verified
        </span>
      </div>

      <div className="relative my-auto py-0.5 text-center sm:py-1.5">
        <p className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:text-[9px] sm:tracking-[0.18em]">
          Awarded to
        </p>
        <p className="mt-0.5 font-display text-[11px] font-bold tracking-tight text-slate-900 sm:text-base xl:text-lg">
          Harshad Nimble
        </p>
        <p className="mt-0.5 line-clamp-2 text-[7.5px] font-medium leading-tight text-slate-600 sm:mt-1 sm:text-[10px] xl:text-[11px]">
          {item.name}
        </p>
      </div>

      <div className="relative flex items-center justify-between gap-1.5 border-t border-slate-200 pt-1 text-[6.5px] text-slate-500 sm:gap-2 sm:pt-2 sm:text-[9px]">
        <span className="shrink-0">{item.date}</span>
        <span className="truncate font-mono">ID: {item.credentialId}</span>
      </div>
    </div>
  );
}

function AwardsTrophy() {
  return (
    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center sm:h-44 sm:w-44">
      {/* Ambient gold & lime halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.34)_0%,rgba(194,242,46,0.14)_44%,transparent_72%)] blur-xl"
      />
      <svg
        viewBox="0 0 180 180"
        className="relative h-full w-full drop-shadow-[0_14px_28px_rgba(245,180,35,0.28)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="trophyGoldMain" x1="48" y1="22" x2="132" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF4B8" />
            <stop offset="28%" stopColor="#F8D24A" />
            <stop offset="62%" stopColor="#D4951A" />
            <stop offset="100%" stopColor="#8B5804" />
          </linearGradient>
          <linearGradient id="trophyGoldSheen" x1="64" y1="28" x2="96" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#FFF3B0" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="trophyGoldRim" x1="50" y1="26" x2="130" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B47608" />
            <stop offset="35%" stopColor="#FFF7CC" />
            <stop offset="65%" stopColor="#F5C836" />
            <stop offset="100%" stopColor="#9A6105" />
          </linearGradient>
          <linearGradient id="trophyBowlInner" x1="90" y1="20" x2="90" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D4102" />
            <stop offset="100%" stopColor="#B87D0E" />
          </linearGradient>
          <linearGradient id="crystalTop" x1="90" y1="120" x2="90" y2="136" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="crystalLeft" x1="56" y1="130" x2="90" y2="162" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#94A3B8" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="crystalRight" x1="90" y1="130" x2="124" y2="162" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#CBD5E1" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.35" />
          </linearGradient>
          <radialGradient id="pedestalGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground glow */}
        <ellipse cx="90" cy="161" rx="44" ry="8" fill="url(#pedestalGlow)" />

        {/* Faceted crystal pedestal */}
        <polygon points="62,126 118,126 126,154 90,162 54,154" fill="url(#crystalLeft)" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.9" />
        <polygon points="62,126 118,126 108,136 72,136" fill="url(#crystalTop)" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="0.8" />
        <polygon points="72,136 108,136 90,162" fill="#FFFFFF" fillOpacity="0.34" />
        <polygon points="54,154 72,136 90,162" fill="#94A3B8" fillOpacity="0.42" />
        <polygon points="108,136 126,154 90,162" fill="url(#crystalRight)" />
        <line x1="62" y1="126" x2="72" y2="136" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="0.9" />
        <line x1="118" y1="126" x2="108" y2="136" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="0.9" />
        <line x1="72" y1="136" x2="108" y2="136" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="0.9" />

        {/* Gold collar base on crystal */}
        <ellipse cx="90" cy="127" rx="19" ry="4.5" fill="url(#trophyGoldRim)" />
        <path d="M74 123 C74 126.5, 106 126.5, 106 123 L102 117 C102 119.5, 78 119.5, 78 117 Z" fill="url(#trophyGoldMain)" />

        {/* Stem */}
        <path d="M84 96 L96 96 L99 118 C99 120.5, 81 120.5, 81 118 Z" fill="url(#trophyGoldMain)" />
        <ellipse cx="90" cy="99" rx="9" ry="3.2" fill="url(#trophyGoldRim)" />

        {/* Left & Right handles */}
        <path
          d="M57 38 C37 36, 35 68, 56 79 C61 81.5, 65 81, 69 78"
          stroke="url(#trophyGoldMain)"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path
          d="M56 41 C41 40, 40 66, 57 76"
          stroke="#FFF7CC"
          strokeOpacity="0.65"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M123 38 C143 36, 145 68, 124 79 C119 81.5, 115 81, 111 78"
          stroke="url(#trophyGoldMain)"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path
          d="M124 41 C139 40, 140 66, 123 76"
          stroke="#FFF7CC"
          strokeOpacity="0.55"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Cup body */}
        <path
          d="M54 30 L126 30 C125 68, 111 94, 90 98 C69 94, 55 68, 54 30 Z"
          fill="url(#trophyGoldMain)"
        />
        {/* Cup inner depth & top rim */}
        <ellipse cx="90" cy="30" rx="36" ry="7.2" fill="url(#trophyGoldRim)" />
        <ellipse cx="90" cy="30.5" rx="31.5" ry="4.8" fill="url(#trophyBowlInner)" />
        {/* Specular highlight band on left side of cup */}
        <path
          d="M62 37 C63 62, 71 84, 83 92 C77 82, 73 61, 72 37 Z"
          fill="url(#trophyGoldSheen)"
        />

        {/* Sparkle stars & particles */}
        <path d="M40 24 L41.5 28.5 L46 30 L41.5 31.5 L40 36 L38.5 31.5 L34 30 L38.5 28.5 Z" fill="#FDE68A" />
        <path d="M138 30 L139.2 33.5 L142.8 34.8 L139.2 36 L138 39.5 L136.8 36 L133.2 34.8 L136.8 33.5 Z" fill="#FDE68A" />
        <path d="M36 92 L37 95 L40 96 L37 97 L36 100 L35 97 L32 96 L35 95 Z" fill="#C2F22E" fillOpacity="0.85" />
        <path d="M144 96 L145 99 L148 100 L145 101 L144 104 L143 101 L140 100 L143 99 Z" fill="#FDE68A" fillOpacity="0.85" />
        <circle cx="52" cy="112" r="1.5" fill="#FDE68A" fillOpacity="0.7" />
        <circle cx="131" cy="64" r="1.4" fill="#FFF7CC" fillOpacity="0.75" />
        <circle cx="127" cy="115" r="1.8" fill="#C2F22E" fillOpacity="0.65" />
      </svg>
    </div>
  );
}

function Awards() {
  return (
    <section
      id="certificates"
      className="relative px-3.5 py-8 text-white sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="flex flex-row items-center justify-between gap-3 md:items-end md:gap-8">
            <div className="min-w-0 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C2F22E]/35 bg-[#C2F22E]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2F22E] sm:px-4 sm:py-1.5 sm:text-[11px]">
                Honors &amp; Certifications
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold leading-[1.06] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-6xl">
                Certificates and<br />Industry <span className="text-[#C2F22E]">Recognition</span>
              </h2>
              <p className="mt-2 max-w-2xl text-xs text-white/60 sm:mt-4 sm:text-base">
                Recognized by industry leaders for excellence in design, strategy, and digital innovation.
              </p>
            </div>

            <AwardsTrophy />
          </div>
        </Reveal>

        <div className="relative mt-6 grid grid-cols-2 gap-2.5 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 xl:gap-6">
          {certifications.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08} className="h-full">
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#C2F22E]/28 bg-[#141712]/92 p-2.5 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C2F22E]/60 sm:rounded-2xl sm:p-4 xl:p-5">
                <div
                  aria-hidden="true"
                  className="radial-mask-bg-fill pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(194,242,46,0.22)_0%,rgba(217,217,217,0)_100%)]"
                />

                <div className="relative">
                  <CertificatePreview item={item} />
                </div>

                <div className="relative mt-2 flex flex-1 flex-col justify-between gap-1.5 sm:mt-4 sm:gap-4">
                  <div>
                    <h3 className="font-display text-[11px] font-semibold leading-snug text-white sm:text-base xl:text-lg">
                      {item.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5 sm:gap-2 sm:pt-1">
                    <p className="text-[10px] font-medium text-[#C2F22E] sm:text-xs xl:text-sm">
                      {item.issuer} · {item.date}
                    </p>

                    {item.verifyUrl ? (
                      <a
                        href={item.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-[#C2F22E]/45 bg-[#C2F22E]/10 px-2 py-0.5 text-[10px] font-semibold text-[#C2F22E] transition-colors hover:bg-[#C2F22E] hover:text-black sm:px-3 sm:py-1.5 sm:text-xs"
                      >
                        Verify <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-[#C2F22E]/35 bg-[#C2F22E]/8 px-2 py-0.5 text-[10px] font-semibold text-[#C2F22E] sm:px-3 sm:py-1.5 sm:text-xs">
                        Verified
                      </span>
                    )}
                  </div>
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
    {
      label: "Behance",
      href: "https://www.behance.net/harshadnimble",
      badge: "Bē",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/harshad-nimble-43378a197/",
      badge: "in",
    },
  ];

  return (
    <footer
      id="portfolio-contact"
      className="relative px-3.5 pt-8 pb-8 text-white sm:px-8 sm:pt-20 sm:pb-14 lg:px-12"
    >
      <div className="relative mx-auto max-w-[1400px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#121411]/95 px-4 py-6 shadow-2xl backdrop-blur-2xl sm:rounded-[2.25rem] sm:px-12 sm:py-14 lg:px-16 lg:py-16">
            {/* Subtle lime hairline accents along top & bottom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#C2F22E]/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#C2F22E]/70 to-transparent"
            />
            {/* Ambient card glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#C2F22E]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#C2F22E]/10 blur-3xl"
            />

            <div className="relative grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              {/* Left Column: CTA */}
              <div className="lg:col-span-6">
                <span className="inline-flex items-center rounded-full bg-[#C2F22E] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#111111] shadow-[0_0_24px_rgba(194,242,46,0.45)] sm:px-4 sm:py-1.5 sm:text-[11px]">
                  Let&apos;s Work Together
                </span>

                <h2 className="mt-4 font-display text-2xl font-bold leading-[1.08] tracking-tight text-white sm:mt-6 sm:text-4xl lg:text-5xl">
                  Ready to Bring Your
                  <br />
                  <span className="text-[#C2F22E]">Vision to Life?</span>
                </h2>

                <p className="mt-2.5 max-w-md text-xs leading-relaxed text-white/60 sm:mt-4 sm:text-base">
                  Available for freelance, contract work, and creative collaborations worldwide. Let&apos;s create something extraordinary.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3.5">
                  <a
                    href="https://wa.me/918830695460?text=Hi%20Harshad%2C%20I%27d%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-[#C2F22E] px-4 py-2.5 text-xs font-semibold text-[#111111] shadow-[0_0_28px_rgba(194,242,46,0.38)] transition-transform hover:scale-[1.03] hover:bg-[#b8e632] sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 fill-current sm:h-4 sm:w-4" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.69-.17 1.37Z" />
                    </svg>
                    WhatsApp Chat
                  </a>
                  <a
                    href="mailto:harshadnimble@gmail.com"
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#111111] shadow-[0_0_24px_rgba(255,255,255,0.25)] transition-transform hover:scale-[1.03] sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
                  >
                    Get in Touch <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </a>
                </div>
              </div>

              {/* Right Column: Identity, Contact Details & Socials */}
              <div className="flex flex-col justify-between gap-10 lg:col-span-6 lg:pl-8">
                <div className="flex items-center gap-3.5 lg:self-end">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] font-display text-sm font-extrabold tracking-tight text-white">
                    HN
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold leading-tight text-white">
                      Harshad Nimble
                    </p>
                    <p className="mt-0.5 text-xs text-white/55">
                      Visual Designer &amp; Art Director
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-4">
                  <h6 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                    <span className="h-2 w-2 rounded-full bg-[#C2F22E]" aria-hidden="true" />
                    Reach out
                  </h6>

                  <a
                    href="mailto:harshadnimble@gmail.com"
                    className="group inline-flex items-center gap-3 text-base font-medium text-white transition-colors hover:text-[#C2F22E] sm:text-xl"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-white/55 transition-colors group-hover:text-[#C2F22E] sm:h-5 sm:w-5" aria-hidden="true" />
                    <span className="break-all">harshadnimble@gmail.com</span>
                  </a>

                  <a
                    href="https://wa.me/918830695460"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 text-base font-medium text-white transition-colors hover:text-[#C2F22E] sm:text-xl"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-white/55 transition-colors group-hover:text-[#C2F22E] sm:h-5 sm:w-5" aria-hidden="true" />
                    <span aria-hidden="true" className="text-base leading-none sm:text-lg">🇮🇳</span>
                    <span>+91 88306 95460</span>
                  </a>

                  <ul className="mt-2 flex flex-wrap gap-3">
                    {socials.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/85 transition-all hover:border-[#C2F22E]/60 hover:bg-white/[0.08] hover:text-white sm:text-sm"
                        >
                          <span className="flex h-4 w-4 items-center justify-center rounded bg-white/15 text-[9px] font-extrabold text-white">
                            {social.badge}
                          </span>
                          <span>{social.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C2F22E]" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-white/45 sm:flex-row sm:items-center sm:text-sm">
          <p>© {year} Harshad Nimble · Portfolio</p>
          <p>Visual Designer · Art Director · Motion Designer</p>
        </div>
      </div>
    </footer>
  );
}

export default function PortfolioTwoSections() {
  return (
    <LazyMotion features={domAnimation}>
      <div className="text-white">
        <Awards />
        <SelectedWork />
        <WhyWorkWithMe />
        <Services />
        {/* <TrustedBy /> */}
        {/* <Testimonials /> */}
        {/* <FAQ /> */}
        <ContactFooter />
      </div>
    </LazyMotion>
  );
}
