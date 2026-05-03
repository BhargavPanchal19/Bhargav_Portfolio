import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HeroScene = lazy(() => import("./HeroScene"));

export default function Hero() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden pt-20">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center h-full relative z-10">
        
        {/* 3D Scene Container */}
        <div className="absolute md:relative inset-0 md:inset-auto md:w-1/2 h-[50vh] md:h-[80vh] flex items-center justify-center">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>

        {/* Content */}
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center mt-32 md:mt-0 relative z-10 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/50 tracking-[0.2em] uppercase text-sm mb-4">Software Engineer</p>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Bhargav <br /> Panchal
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-white/70 max-w-lg mb-10 font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Building intelligent systems with precision. AI/ML & Full Stack Developer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex gap-6 items-center"
          >
            <button 
              onClick={() => scrollTo('projects')}
              className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-none font-medium hover:bg-white/90 transition-all duration-300"
              data-testid="btn-view-work"
            >
              View Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollTo('contact')}
              className="text-white/60 hover:text-white transition-colors duration-300 font-medium"
              data-testid="btn-contact-me"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
