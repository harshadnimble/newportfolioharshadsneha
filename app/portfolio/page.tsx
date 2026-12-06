import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero";
import Navbar from "../components/Navbar";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const projects: HelixProject[] = [
  {
    src: "/projects/acelabs/radiant-ritual.jpg",
    title: "Acelabs — Skincare Campaign",
    href: "/portfolio/acelabs",
  },
  {
    src: "/projects/autohangar/gallery/media-01.jpg",
    title: "AutoHangar Service — Automotive Campaign",
    href: "/portfolio/autohangar",
  },
  {
    src: "/projects/benzac/cover.svg",
    title: "Benzac — Campaign Films",
    href: "/portfolio/benzac",
  },
  {
    src: "/projects/bharat-vedica/gallery/image-02.jpg",
    title: "Bharat Vedica — A2 Gir Cow Ghee",
    href: "/portfolio/bharat-vedica",
  },
  {
    src: "/projects/bharti-jewellers/gallery/image-02.jpg",
    title: "Bharti Jewellers — Jewellery Campaigns",
    href: "/portfolio/bharti-jewellers",
  },
  {
    src: "/projects/biluma/gallery/logo.jpg",
    title: "Biluma — Campaign Films",
    href: "/portfolio/biluma",
  },
  {
    src: "/projects/olivia/gallery/image-01.jpg",
    title: "Olivia Beauty — Cosmetics Campaigns",
    href: "/portfolio/olivia",
  },
  {
    src: "/projects/viopatch/gallery/image-09.jpg",
    title: "Viopatch — Pain Relief Campaigns",
    href: "/portfolio/viopatch",
  },
  {
    src: "/projects/7-aces/gallery/image-01.jpg",
    title: "7 Aces — Pune Badminton League Campaign",
    href: "/portfolio/7-aces",
  },
  {
    src: "/projects/connplex/gallery/image-01.jpg",
    title: "Connplex — Cinema Brand Campaigns",
    href: "/portfolio/connplex",
  },
  {
    src: "/projects/earthy-staples/gallery/image-01.jpg",
    title: "Earthy Staples — Food Campaigns",
    href: "/portfolio/earthy-staples",
  },
  {
    src: "/projects/great-white/gallery/image-02.jpg",
    title: "GreatWhite — Brand & Sports Campaigns",
    href: "/portfolio/great-white",
  },
  {
    src: "/projects/khelo-fantasy/gallery/image-01.jpg",
    title: "Khelo Fantasy Live — Fantasy Sports Campaign",
    href: "/portfolio/khelo-fantasy",
  },
  {
    src: "/projects/just-in-time/c1/justintime.watches_1642601239_2754661308071057208_2535601422.jpg",
    title: "Just In Time — Watch Campaigns",
    href: "/portfolio/just-in-time",
  },
  {
    src: "/projects/amg/gallery/amgperformancecentermumbai_1660972921_2908774145010566318_11335775649.jpg",
    title: "AMG Performance Center Mumbai — Automotive Campaigns",
    href: "/portfolio/amg",
  },
  {
    src: "/projects/central-star/gallery/centralstargujarat_1707748110_3301152871813464327_44727697627.jpg",
    title: "Central Star Gujarat — Mercedes-Benz Campaigns",
    href: "/portfolio/central-star",
  },
  {
    src: "/projects/porta-finestra-design/gallery/044d57148907479.62de515d2e0d6.png",
    title: "Porta Finestra Design — Visual Design",
    href: "/portfolio/porta-finestra-design",
  },
];

const ribbonProjects: HelixProject[] = projects.map((project, index) => ({
  ...project,
  ...([
    { src: "/logos/acelabs.png", aspectRatio: 3.46 },
    { src: "/logos/Auto%20Hangar.png", aspectRatio: 6.67 },
    { src: "/logos/banzac.png", aspectRatio: 4.67 },
    { src: "/logos/bharat%20vedica.png", aspectRatio: 2.8 },
    { src: "/logos/Bharti%20Jewellers.png", aspectRatio: 0.8 },
    { src: "/logos/biluma-logo.png", aspectRatio: 4.25 },
    { src: "/logos/olivia.png", aspectRatio: 2.26 },
    { src: "/logos/VIOPATCH.png", aspectRatio: 4.52 },
    { src: "/logos/7%20ACES.png", aspectRatio: 1.05 },
    { src: "/logos/Connplex%20Cinema.png", aspectRatio: 0.99 },
    { src: "/logos/Earthy%20Staples.png", aspectRatio: 0.68 },
    { src: "/logos/great%20white.png", aspectRatio: 5.11 },
    { src: "/logos/Khelo%20Fantasy%20Live.png", aspectRatio: 2.45 },
    { src: "/logos/Just%20In%20Time.png", aspectRatio: 5.1 },
    { src: "/projects/amg/gallery/amgperformancecentermumbai_1660972921_2908774145010566318_11335775649.jpg", aspectRatio: 1.5 },
    { src: "/projects/central-star/gallery/centralstargujarat_1707748110_3301152871813464327_44727697627.jpg", aspectRatio: 1.5 },
    { src: "/projects/porta-finestra-design/gallery/044d57148907479.62de515d2e0d6.png", aspectRatio: 1.5 },
  ][index] ?? { src: project.src }),
}));

export default function PortfolioPage() {
  return (
    <>
      <Navbar baseHref="/portfolio-2" />
      <main className={`w-full ${poppins.variable} font-[family-name:var(--font-poppins)]`}>
        <HelixRibbonHero
          greeting="Selected"
          name="Work"
          portrait="/harshad.png"
          portraitAlt="Harshad Nimble, visual designer"
          projects={projects}
          ribbonProjects={ribbonProjects}
          brand="Harshad Nimble"
          links={[
            { label: "Home", href: "/" },
            { label: "Work", href: "/#work" },
            { label: "About", href: "/#about" },
            { label: "Contact", href: "/#connect" },
          ]}
          cta={{ label: "Let’s talk", href: "/#connect" }}
          count={`( ${projects.length} selected projects )`}
          bio="Brand and campaign work across beauty, automotive, food, sport, healthcare, entertainment, jewellery, and design."
          scrollHint="Scroll to explore"
          background="radial-gradient(50% 50% at 50% 50%, rgba(194, 242, 46, 0.36) 0%, rgba(217, 217, 217, 0) 100%), rgba(17,18,16,0.15)"
          foreground="#f6f6ef"
          fontHref={null}
          fontSans="var(--font-poppins)"
          fontDisplay="var(--font-poppins)"
          showNav={false}
        />
      </main>
    </>
  );
}
