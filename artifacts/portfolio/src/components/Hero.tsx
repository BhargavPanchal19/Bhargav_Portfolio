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
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center h-full relative z-10 gap-12 md:gap-16 lg:gap-24">
        
        {/* 3D Scene Container */}
        <div className="absolute md:relative inset-0 md:inset-auto md:flex-1 md:basis-0 md:min-w-0 md:shrink-0 md:pr-2 lg:pr-4 h-[50vh] md:h-[80vh] flex items-center justify-center">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>

        {/* Content */}
        <div className="w-full md:flex-1 md:basis-0 md:min-w-0 flex flex-col items-start justify-center mt-32 md:mt-0 md:pl-2 lg:pl-4 relative z-10 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-muted-foreground tracking-[0.2em] uppercase text-sm mb-4">Software Engineer</p>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black text-foreground tracking-tighter leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Bhargav <br /> Panchal
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground max-w-lg mb-10 font-light leading-relaxed"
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
              className="group flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-none font-medium hover:opacity-90 transition-all duration-300"
              data-testid="btn-view-work"
            >
              View Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollTo('contact')}
              className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium"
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
