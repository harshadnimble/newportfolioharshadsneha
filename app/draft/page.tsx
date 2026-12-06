import Elias from "@/components/ui/elias-author-hero";
import PortfolioTwoSections from "../portfolio-2/sections";
export default function Home() {
  return (
    <div>
      <Elias
        brand={{ name: "Harshad Nimble", href: "/" }}
        navLinks={{
          left: [
            { label: "Home", href: "/" },
            { label: "Portfolio 1", href: "/portfolio" },
          ],
          right: [
            { label: "About", href: "/#work-with-me" },
            { label: "Contact", href: "/#portfolio-contact" },
          ],
        }}
        navCta={{ label: "Let’s talk", href: "mailto:harshadnimble@gmail.com" }}
        navStatus={{ label: "Available", detail: "For select projects" }}
        name={{ first: "Harshad", last: "Nimble" }}
        intro={{
          roles: ["Visual Designer", "Art Director", "UI/UX Designer"],
          headline: ["Thoughtful visuals", "for people and", "brands."],
          description:
            "I create brand identities and digital experiences that make complex ideas feel clear, human, and memorable.",
        }}
        portrait={{
          src: "/harshadnimble.png",
          width: 409,
          height: 610,
          alt: "Harshad Nimble, visual designer",
        }}
        letter={{
          eyebrow: "A note from the studio",
          greeting: "Dear future,",
          stamp: "Seal & send",
          postmark: "Design studio",
          seal: "H",
          sealing: "A note for what comes next",
          messages: [
            "I will keep asking better questions before I open the design tools.",
            "I will make room for the small details that make a product feel human.",
            "I will turn a complicated idea into something clear and useful.",
            "I will leave space for one more good idea to arrive.",
          ],
          counter: "Note",
        }}
        socialLinks={[
          { label: "Behance", href: "https://www.behance.net/harshadnimble" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/harshad-nimble-43378a197/" },
        ]}
      />
      <PortfolioTwoSections />
    </div>
  );
}
