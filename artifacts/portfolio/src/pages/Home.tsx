import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white selection:bg-white selection:text-black">
      <LoadingScreen />
      <Navbar />
      
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Contact />
      
      <footer className="py-8 bg-[#0a0a0a] border-t border-white/10 text-center">
        <p className="text-white/40 text-sm font-light">
          © {new Date().getFullYear()} Bhargav Panchal. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
