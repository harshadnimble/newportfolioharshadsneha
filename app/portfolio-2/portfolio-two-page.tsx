import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Service from "../components/Service";
import Marquee from "../components/Marquee";
import Profile from "../components/Profile";
import Experience from "../components/Experience";
import Portfolio from "../components/Portfolio";
import Resume from "../components/Resume";
import Project from "../components/Project";
import Testimonials from "../components/Testimonials";
import Connect from "../components/Connect";
import Blog from "../components/Blog";
import Footer from "../components/Footer";
import PortfolioTwoSections from "./sections";

export default function PortfolioTwoPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
         <PortfolioTwoSections />
        {/* <Service />
        <Experience />
        <Portfolio />
        <Resume />
        <Project />
        <Testimonials />
        <Connect />
        <Marquee text="UX Design · App Design · Dashboard · Wireframe · User Research" tone="lime" />
        <Blog />
        <Profile /> */}
      </main>
      <Footer />
    </>
  );
}
