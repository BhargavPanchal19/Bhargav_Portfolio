import { motion } from "framer-motion";
import { lazy, Suspense } from "react";

const MorphingParticles = lazy(() => import("@/components/MorphingParticles"));

export default function About() {
  return (
    <section id="about" className="py-32 md:py-48 relative border-t border-border">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-[minmax(0,1.05fr)_minmax(280px,1.25fr)] gap-12 md:gap-14 lg:gap-20 items-center"
        >
          <div className="md:pr-8">
            <h2 className="text-sm tracking-[0.2em] text-muted-foreground uppercase font-medium mb-6">About</h2>
            <h3 className="text-3xl md:text-5xl font-light text-foreground leading-tight mb-6 max-w-[700px]">
              I build with AI—and ship real products, faster.
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-[650px] font-light">
              Every project on this site was built with AI in the loop. That's not a secret—it's how I work. Using AI saves me a lot of time: less boilerplate, fewer dead ends, more room to actually build. I set the direction, architect the stack, review every piece, and ship. AI handles the heavy lifting; I handle the product, the structure, and making sure it works when users hit it. Full-stack, ML, mobile—same workflow, ship in less time, still my call on what goes live.
            </p>
          </div>

          <div className="relative flex items-center justify-center md:justify-end min-h-0 w-full">
            <div className="h-[clamp(480px,min(78vh,920px),920px)] w-full max-w-full md:min-h-[520px]">
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-muted-foreground/30 border-t-foreground rounded-full animate-spin" />
                </div>
              }>
                <MorphingParticles className="h-full w-full" />
              </Suspense>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
