import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Profile from "../components/Profile";
import Experience from "../components/Experience";
import PortfolioTwoSections from "./sections";

export default function PortfolioTwoPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Profile />
        <Experience />
        <PortfolioTwoSections />
        {/* <Service />
        <Portfolio />
        <Resume />
        <Project />
        <Testimonials />
        <Connect />
        <Marquee text="UX Design · App Design · Dashboard · Wireframe · User Research" tone="lime" />
        <Blog />
        */}
      </main>
    </>
  );
}
