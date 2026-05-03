import { motion } from "framer-motion";

const skills = [
  { name: "Python", category: "Language" },
  { name: "TypeScript", category: "Language" },
  { name: "TensorFlow", category: "ML/AI" },
  { name: "PyTorch", category: "ML/AI" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "FastAPI", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Docker", category: "DevOps" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "Git", category: "Tools" }
];

export default function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="skills" className="py-32 bg-[#0a0a0a] border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="mb-16 md:mb-24 flex items-end justify-between">
          <h2 className="text-sm tracking-[0.2em] text-white/40 uppercase font-medium">Technical Arsenal</h2>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={item}
              className="group relative p-6 border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              data-testid={`skill-card-${index}`}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-opacity duration-300 pointer-events-none" />
              <p className="text-white/40 text-xs tracking-wider uppercase mb-3 font-mono">{skill.category}</p>
              <h4 className="text-white font-medium text-lg">{skill.name}</h4>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
