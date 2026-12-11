import PortfolioHero from "@/components/ui/portfolio-hero";
import CaseStudiesBento from "@/components/ui/case-studies-bento";
import Navbar from "../components/Navbar";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const projects = [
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
  {
    src: "/projects/prime-nuts/gallery/primenuts_1703478625_3265337830886887938_4684897651.jpg",
    title: "Prime Nuts — Dry Fruits & Festive Campaign",
    href: "/portfolio/prime-nuts",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <Navbar baseHref="/portfolio-2" />
      <main className={`w-full ${poppins.variable} font-[family-name:var(--font-poppins)]`}>
        <PortfolioHero
          eyebrow="Portfolio · Harshad Nimble"
          countLabel={`( ${projects.length} selected projects )`}
          disciplines="Motion · UI/UX · Branding"
          portraitSrc="/harshad.png"
          portraitAlt="Harshad Nimble, visual designer"
        />
        <CaseStudiesBento allProjects={projects} />
      </main>
    </>
  );
}
