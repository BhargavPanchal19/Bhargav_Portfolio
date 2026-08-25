import { motion } from "framer-motion";

type Experience = {
  role: string;
  period: string;
  description: string;
  company?: string;
  college?: string;
  university?: string;
  cgpa?: number;
  link?: string;
};

/** Oldest → newest (top to bottom on the page) */
const experiences: Experience[] = [
  {
    role: "B.Tech — Started",
    college: "New LJ Institute of Engineering & Technology",
    university: "(GTU)",
    period: "2022",
    description:
      "Began B.Tech under GTU—building a foundation in programming, computer science fundamentals, and software development.",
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
    role: "Final Intern (MERN Stack)",
    company: "Icode49 Technolabs",
    period: "Jan – Mar 2026",
    description:
      "Capstone industry internship built on MERN Stack—shipping production web applications, developing scalable RESTful APIs, and collaborating with the engineering team using MongoDB, Express.js, React, and Node.js.",
  },
  {
    role: "B.Tech (Completed)",
    college: "New LJ Institute of Engineering & Technology",
    university: "(GTU)",
    cgpa: 9.09,
    period: "2022 — 2026",
    description:
      "Completed B.Tech from GTU with a focus on software engineering, artificial intelligence, and applied machine learning through coursework and industry internships.",
  },
];

function experienceKey(exp: Experience) {
  return `${exp.role}-${exp.period}-${exp.company ?? exp.college ?? "entry"}`;
}

function ExperienceMeta({ exp }: { exp: Experience }) {
  if (exp.college || exp.university || exp.cgpa != null) {
    return (
      <div className="mb-4 space-y-1.5">
        {exp.college && (
          <p className="text-sm font-medium text-muted-foreground">{exp.college}</p>
        )}
        {exp.university && (
          <p className="text-sm font-medium text-muted-foreground">{exp.university}</p>
        )}
        {exp.cgpa != null && (
          <p className="text-sm font-medium text-muted-foreground">
            <span className="text-foreground/70">CGPA:</span>{" "}
            <span className="font-mono text-foreground">{exp.cgpa.toFixed(2)}</span>
          </p>
        )}
      </div>
    );
  }

  if (!exp.company) return null;

  return (
    <h4 className="mb-4 font-medium text-muted-foreground">
      {exp.link ? (
        <a
          href={exp.link}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-foreground underline-offset-4 hover:underline"
        >
          {exp.company}
        </a>
      ) : (
        exp.company
      )}
    </h4>
  );
}

export default function Timeline() {
  return (
    <section id="experience" className="border-t border-border py-32">
      <div className="container mx-auto max-w-4xl px-6 md:px-12">
        <div className="mb-20">
          <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Experience & Education
          </h2>
        </div>

        <div className="relative border-l border-border pl-8 md:border-none md:pl-0">
          <div className="absolute top-0 bottom-0 left-[50%] hidden w-px -translate-x-1/2 bg-border md:block" />

          <div className="flex flex-col gap-16 md:gap-24">
            {experiences.map((exp, index) => (
              <motion.div
                key={experienceKey(exp)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`group relative flex w-full flex-col items-start justify-between md:flex-row md:items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
              >
                <div className="absolute left-[-37px] top-1 h-3 w-3 rounded-full border-2 border-muted-foreground/50 bg-background transition-colors duration-500 group-hover:border-foreground group-hover:bg-foreground md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2" />

                <div className="w-full md:w-[45%]">
                  <div
                    className={`flex flex-col ${index % 2 === 0 ? "md:items-start" : "md:items-end md:text-right"
                      }`}
                  >
                    <span className="mb-2 font-mono text-sm tracking-wider text-muted-foreground">
                      {exp.period}
                    </span>
                    <h3 className="mb-1 text-xl font-semibold text-foreground">{exp.role}</h3>
                    <ExperienceMeta exp={exp} />
                    <p className="font-light leading-relaxed text-muted-foreground">
                      {exp.description}
                    </p>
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
