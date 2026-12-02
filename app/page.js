import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ClientBackground from "@/components/ClientBackground";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen text-brand-white selection:bg-brand-cyan selection:text-brand-black overflow-x-clip">
        <ClientBackground />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
