import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 md:py-48 bg-[#0a0a0a] relative border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-24"
        >
          <div>
            <h2 className="text-sm tracking-[0.2em] text-white/40 uppercase font-medium">About</h2>
          </div>
          
          <div>
            <h3 className="text-3xl md:text-5xl font-light text-white leading-tight mb-8">
              I craft production-grade AI systems and scalable full-stack applications.
            </h3>
            <p className="text-lg text-white/50 leading-relaxed max-w-2xl font-light">
              Passionate about the intersection of machine learning and elegant software engineering. I believe in writing code that is as beautiful under the hood as the interface it powers. With a foundation in robust backend architecture and cutting-edge AI models, I build solutions that don't just work—they excel.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
