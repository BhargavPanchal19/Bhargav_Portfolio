import { motion } from "framer-motion";

const experiences = [
  {
    role: "ML Research Intern",
    company: "DeepMind",
    period: "2023 — Present",
    description: "Researching novel architectures for reinforcement learning agents in simulated environments. Implemented optimized training pipelines."
  },
  {
    role: "Software Engineer",
    company: "Tech Startup",
    period: "2021 — 2023",
    description: "Architected scalable microservices using Node.js and FastAPI. Led the migration to a Kubernetes-based deployment."
  },
  {
    role: "B.Tech Computer Science",
    company: "University",
    period: "2017 — 2021",
    description: "Graduated with Honors. Specialized in Artificial Intelligence and Distributed Systems."
  }
];

export default function Timeline() {
  return (
    <section id="experience" className="py-32 bg-[#0a0a0a] border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="mb-20">
          <h2 className="text-sm tracking-[0.2em] text-white/40 uppercase font-medium">Experience & Education</h2>
        </div>

        <div className="relative border-l border-white/10 pl-8 md:pl-0 md:border-none">
          <div className="hidden md:block absolute top-0 bottom-0 left-[50%] w-[1px] bg-white/10 -translate-x-1/2" />
          
          <div className="flex flex-col gap-16 md:gap-24">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between w-full group ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-[-37px] md:left-1/2 top-1 md:top-1/2 w-3 h-3 bg-[#0a0a0a] border-2 border-white/30 rounded-full md:-translate-x-1/2 md:-translate-y-1/2 group-hover:border-white group-hover:bg-white transition-colors duration-500" />
                
                <div className="w-full md:w-[45%]">
                  <div className={`flex flex-col ${index % 2 === 0 ? "md:items-start" : "md:items-end md:text-right"}`}>
                    <span className="text-white/40 text-sm font-mono tracking-wider mb-2">{exp.period}</span>
                    <h3 className="text-xl font-semibold text-white mb-1">{exp.role}</h3>
                    <h4 className="text-white/70 font-medium mb-4">{exp.company}</h4>
                    <p className="text-white/50 font-light leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
