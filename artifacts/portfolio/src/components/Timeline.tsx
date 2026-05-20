import { motion } from "framer-motion";

type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
  link?: string;
};

/** Oldest → newest (top to bottom on the page) */
const experiences: Experience[] = [
  {
    role: "B.Tech — Started",
    company: "New LJ Institute of Engineering & Technology",
    period: "2022",
    description:
      "Began undergraduate studies in engineering, laying the foundation in programming, computer science fundamentals, and software development.",
  },
  {
    role: "AI Intern",
    company: "IBM",
    period: "Jul 2024",
    description:
      "IBM AI internship—worked on intelligent systems, enterprise AI tooling, and practical ML pipelines under industry mentorship.",
  },
  {
    role: "AI / ML Intern",
    company: "IntelAI",
    period: "Jul 2025",
    description:
      "IntelAI internship—applied machine learning and AI engineering on production-oriented tasks, from model experimentation to integration with business workflows.",
  },
  {
    role: "AI / ML Intern",
    company: "Topnotch Solutions",
    period: "Jul 2025",
    description:
      "Built and integrated machine learning workflows—data preparation, model experimentation, and deployment support for real-world business use cases.",
  },
  {
    role: "Final Intern",
    company: "Icode49 Technolabs",
    period: "Jan 2026",
    description:
      "Capstone industry internship—shipping production features, collaborating with the engineering team, and applying full-stack and AI skills on live client work.",
  },
  {
    role: "B.Tech (Completed)",
    company: "New LJ Institute of Engineering & Technology",
    period: "2022 — 2026",
    description:
      "Completed Bachelor of Technology with a focus on software engineering, artificial intelligence, and applied machine learning through coursework and industry internships.",
  },
  {
    role: "Co-Founder · Software & AI",
    company: "CodeTrio Studio",
    period: "Mar 2026 — Present",
    description:
      "Launched codetrio.studio—a startup building client products across web, mobile, and AI. Leading delivery, architecture, and full-stack development for new ventures.",
    link: "https://codetrio.studio",
  },
];

export default function Timeline() {
  return (
    <section id="experience" className="py-32 border-t border-border">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="mb-20">
          <h2 className="text-sm tracking-[0.2em] text-muted-foreground uppercase font-medium">Experience & Education</h2>
        </div>

        <div className="relative border-l border-border pl-8 md:pl-0 md:border-none">
          <div className="hidden md:block absolute top-0 bottom-0 left-[50%] w-[1px] bg-border -translate-x-1/2" />
          
          <div className="flex flex-col gap-16 md:gap-24">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between w-full group ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-[-37px] md:left-1/2 top-1 md:top-1/2 w-3 h-3 bg-background border-2 border-muted-foreground/50 rounded-full md:-translate-x-1/2 md:-translate-y-1/2 group-hover:border-foreground group-hover:bg-foreground transition-colors duration-500" />
                
                <div className="w-full md:w-[45%]">
                  <div className={`flex flex-col ${index % 2 === 0 ? "md:items-start" : "md:items-end md:text-right"}`}>
                    <span className="text-muted-foreground text-sm font-mono tracking-wider mb-2">{exp.period}</span>
                    <h3 className="text-xl font-semibold text-foreground mb-1">{exp.role}</h3>
                    <h4 className="text-muted-foreground font-medium mb-4">
                      {exp.link ? (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-foreground transition-colors underline-offset-4 hover:underline"
                        >
                          {exp.company}
                        </a>
                      ) : (
                        exp.company
                      )}
                    </h4>
                    <p className="text-muted-foreground font-light leading-relaxed">{exp.description}</p>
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
