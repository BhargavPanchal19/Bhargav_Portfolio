import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Neural Code Assistant",
    description: "AI-powered coding assistant using transformer models to generate, review, and refactor code in real-time.",
    tech: ["Python", "PyTorch", "FastAPI", "React"],
    link: "#"
  },
  {
    title: "Distributed ML Pipeline",
    description: "Scalable data processing pipeline designed for training large language models with high throughput.",
    tech: ["Kubernetes", "Apache Kafka", "Python", "Docker"],
    link: "#"
  },
  {
    title: "Vision-Based Defect Detection",
    description: "Computer vision system deployed for industrial quality control, detecting micro-anomalies in manufacturing.",
    tech: ["PyTorch", "OpenCV", "FastAPI", "PostgreSQL"],
    link: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 md:py-48 bg-[#0a0a0a] border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="mb-20">
          <h2 className="text-sm tracking-[0.2em] text-white/40 uppercase font-medium">Selected Works</h2>
        </div>

        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative flex flex-col md:flex-row justify-between items-start md:items-center p-8 md:p-12 border border-white/10 bg-[#0c0c0c] hover:bg-[#111] transition-colors duration-500"
              whileHover={{ y: -5 }}
              data-testid={`project-card-${index}`}
            >
              <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-colors duration-500 pointer-events-none" />
              
              <div className="max-w-2xl mb-8 md:mb-0">
                <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4 group-hover:text-white/90 transition-colors">{project.title}</h3>
                <p className="text-white/60 leading-relaxed mb-6 font-light">{project.description}</p>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs tracking-wider uppercase text-white/40 border border-white/10 px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <a 
                href={project.link} 
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover:text-white group-hover:border-white group-hover:bg-white/5 transition-all duration-300"
                aria-label="View Project"
              >
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
