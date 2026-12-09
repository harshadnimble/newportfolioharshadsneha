export const profile = {
  name: "Harshad Nimble",
  initials: "HN",
  role: "Lead Visual Designer",
  company: "Sharpsell.ai",
  location: "Mumbai, Maharashtra, India",
  tagline: "BRAND IDENTITY + VISUAL DESIGN + UI/UX + ART DIRECTION",
  bio: "As the Lead Visual Designer at Sharpsell.ai, I drive the creative vision behind our user experiences — shaping brand identity, product visuals and campaign design end to end.",
  behance: "https://www.behance.net/harshadnimble",
  linkedin: "https://www.linkedin.com/in/harshad-nimble-43378a197/",
};

export const education = [
  {
    school: "Zee Institute of Creative Art (ZICA)",
    location: "Borivali, Mumbai",
    period: "2017 - 2020",
  },
];

export const certifications = [
  { name: "LinkedIn Content and Creative Design Certification", issuer: "LinkedIn" },
  { name: "Digital Marketing Certified", issuer: "HubSpot Academy" },
  { name: "Apple Ads Certified", issuer: "Apple" },
  { name: "Fundamentals of Digital Marketing", issuer: "Google" },
];

export const experience = [
  {
    company: "Sharpsell.ai",
    role: "Lead Visual Designer",
    period: "Current",
    description:
      "Driving creative vision across product and brand — visual design, brand identity and campaign work.",
  },
];

export const interests = [
  "Brand Identity",
  "Typography",
  "UI/UX Design",
  "Art Direction",
  "Motion Design",
];

export type ToolItem = {
  id:
    | "photoshop"
    | "illustrator"
    | "indesign"
    | "xd"
    | "after-effects"
    | "premiere-pro"
    | "figma"
    | "antigravity"
    | "stitch"
    | "google-ai-studio";
  name: string;
  image?: string;
  isWordmark?: boolean;
};

export const tools: ToolItem[] = [
  { id: "photoshop", name: "Photoshop" },
  { id: "illustrator", name: "Illustrator" },
  { id: "indesign", name: "InDesign" },
  { id: "xd", name: "Adobe XD" },
  { id: "after-effects", name: "After Effects", image: "/tools/after-effects.png" },
  { id: "premiere-pro", name: "Premiere Pro", image: "/tools/premiere-pro.png" },
  { id: "figma", name: "Figma" },
  { id: "antigravity", name: "Antigravity", image: "/tools/antigravity.png" },
  { id: "stitch", name: "Stitch", image: "/tools/stitch.png", isWordmark: true },
  { id: "google-ai-studio", name: "Google AI Studio", image: "/tools/google-ai-studio.png" },
];

export type WorkSectionData = {
  slug: string;
  label: string;
  title: string;
  description: string;
};

export const workSections: WorkSectionData[] = [
  {
    slug: "logofolio",
    label: "Portfolio — LogoFolio",
    title: "LogoFolio",
    description:
      "A collection of logo and mark design work. Real case studies from Behance are being migrated in here.",
  },
  {
    slug: "visual-identity",
    label: "Portfolio — Visual Identity",
    title: "Visual Identity",
    description:
      "Brand identity systems — logo, color, type and guidelines built for cohesive, recognizable brands.",
  },
  {
    slug: "website-design",
    label: "Portfolio — Website Design",
    title: "Website Design",
    description: "Web design and product UI work, from concept to responsive layouts.",
  },
  {
    slug: "social-media",
    label: "Portfolio — Social Media",
    title: "Social Media Design",
    description: "Campaign and content design for social — templates, carousels and ad creative.",
  },
];
