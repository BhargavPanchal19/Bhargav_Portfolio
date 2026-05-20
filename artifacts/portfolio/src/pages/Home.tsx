import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

import DecorativeScrollLine from "@/components/DecorativeScrollLine";
import ScrollProgressLine from "@/components/ScrollProgressLine";

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground selection:bg-foreground selection:text-background relative">
      <LoadingScreen />
      <DecorativeScrollLine />
      <ScrollProgressLine />
      <Navbar />
      
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Contact />
      
      <footer className="py-8 bg-background border-t border-border text-center">
        <p className="text-muted-foreground text-sm font-light">
          © {new Date().getFullYear()} Bhargav Panchal. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
