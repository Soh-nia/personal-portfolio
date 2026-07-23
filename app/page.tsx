import Header from "@/components/site/Header";
import SocialRail from "@/components/site/SocialRail";
import Footer from "@/components/site/Footer";
import ScrollReveal from "@/components/site/ScrollReveal";
import ParallaxDots from "@/components/site/ParallaxDots";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Services from "@/components/sections/Services";
import Writing from "@/components/sections/Writing";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <div className="gridlines" />
      <SocialRail />
      <Header />
      <main id="top" className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Services />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
      <ParallaxDots />
    </>
  );
}
