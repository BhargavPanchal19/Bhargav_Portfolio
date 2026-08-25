import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";

/** Replace with your live deploy URLs when available */
const DUDH_SATHI_PLAY_STORE =
  "https://play.google.com/store/apps/details?id=com.dudhsathi.milk_dairy_app&pcampaignid=web_share";
const SPLITSETTLE_PLAY_STORE =
  "https://play.google.com/store/apps/details?id=com.internship.splitkar&pcampaignid=web_share";
/** Update these with your real deployed URLs */
const FITNESS_LIVE_URL = "https://your-fitness-site.com";
const WHATSAPP_ANALYZER_LIVE_URL = "https://your-whatsapp-analyzer.com";

type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  /** Live demo / deployed site */
  liveUrl?: string;
  playStoreUrl?: string;
  details?: string;
  comingSoon?: boolean;
};

const personalProjects: Project[] = [
  {
    id: "fitness-website",
    title: "Fitness Website",
    description:
      "All-in-one fitness platform with gym workouts, diet and nutrition guidance, and personalized plans across every training category and goal.",
    tech: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://spectacular-empanada-256c8b.netlify.app",
    details:
      "Structured workout libraries, meal and macro planning, and category-based programs (strength, cardio, weight loss, muscle gain, and more) so users get a complete health stack in one place.",
  },
  {
    id: "whatsapp-analyzer",
    title: "WhatsApp Chat Analyzer",
    description:
      "Import a WhatsApp chat export and get full conversation analytics—who messaged when, daily and monthly activity, peak hours, and rich graphs. No manual tracking required.",
    tech: ["Python", "React", "Data Visualization"],
    liveUrl: "https://whatsapp-chat-analyzer-e81m.onrender.com/",
    details:
      "Upload your exported chat file only; the app parses messages, builds timelines, compares activity by day and month, and surfaces patterns in interactive charts for individuals and groups.",
  },
  {
    id: "school-management",
    title: "School Management App",
    description:
      "End-to-end school operations with four roles: Admin (Principal), Teacher, Student, and Parent—attendance, academics, notices, and school data in one app.",
    tech: ["React Native", "Firebase", "TypeScript"],
    details:
      "Role-based dashboards for each user type: principals manage school-wide settings and reports; teachers handle classes and grades; students view schedules and assignments; parents track progress and communication.",
  },
  {
    id: "invitekaro",
    title: "InviteKaro Card",
    description:
      "AI-powered invitation card generator—describe your event and get polished, share-ready digital cards in seconds.",
    tech: ["Next.js", "AI", "React"],
    details:
      "Smart templates and AI copy/layout suggestions for weddings, birthdays, corporate events, and festivals—export or share cards without design tools.",
  },
  {
    id: "home-circle",
    title: "Home Circle",
    description:
      "Comprehensive society management platform for housing communities—resident operations, gate security, visitor approvals, maintenance tracking, and notice boards.",
    tech: ["React Native", "Firebase", "TypeScript"],
    details:
      "Designed for modern apartment complexes and housing societies with role-based access for Residents, Admin Committees, and Security Personnel. Features real-time visitor check-ins & approvals, emergency security alerts, complaint ticketing, maintenance fee records, and digital announcements.",
  }


];

const teamProjects: Project[] = [
  {
    id: "splitsettle",
    title: "SplitSettle",
    description:
      "Split expenses, track balances & settle bills with friends effortlessly.",
    tech: ["Flutter", "Firebase", "Dart"],
    playStoreUrl: SPLITSETTLE_PLAY_STORE,
    details:
      "Collaborative group expense splitting application built to manage shared spending, track who owes what, and settle up easily. Live on Google Play Store; tap the link below to view or install.",
  },
  {
    id: "dudh-sathi",
    title: "Dudh Sathi",
    description:
      "Milk delivery management for milkmen—daily entries, billing, and customer records without manual card ledgers or error-prone calculations.",
    tech: ["Flutter", "Firebase", "Dart"],
    playStoreUrl: DUDH_SATHI_PLAY_STORE,
    details:
      "Built for milkmen who previously tracked daily milk on paper cards. Dudh Sathi digitizes AM/PM delivery logs, automatic totals, customer balances, and monthly bills—fast, accurate, and always in your pocket. Live on Google Play; tap the link below to install.",
  },
  {
    id: "world-travel",
    title: "World Travel Website",
    description:
      "Travel discovery and booking experience with destinations, itineraries, and a modern, responsive UI for global trip planning.",
    tech: ["HTML", "CSS", "JavaScript"],
    details:
      "Team-built marketing and booking front end with destination showcases, package listings, and contact flows for a travel brand.",
  },
  {
    id: "cera-website",
    title: "Cera Website",
    description:
      "Corporate web presence for Cera—product storytelling, brand identity, and lead-focused pages for customers and partners.",
    tech: ["Next.js", "React", "CMS"],
    details:
      "Responsive company site with service pages, contact integration, and performance-focused delivery for the Cera brand.",
  },
  {
    id: "cera-production",
    title: "Cera Production Tracking App",
    description:
      "Internal production tracking for Cera—work orders, stage status, and shop-floor visibility from order to dispatch.",
    tech: ["C#", "ASP.NET", "SQL Server"],
    details:
      "Tracks batches, production stages, and completion metrics so teams see bottlenecks and delivery timelines in real time.",
  },
  {
    id: "alterna-ai",
    title: "AlternaAI",
    description:
      "Built AlternaAI to deliver intelligent insights using machine learning and data-driven analysis.",
    tech: ["Python", "Machine Learning", "React"],
    details:
      "Collaborative ML platform for ingesting datasets, running models, and surfacing actionable insights through dashboards and automated reports.",
  },
];

function ProjectLinks({ project }: { project: Project }) {
  if (project.comingSoon) return null;

  const hasLive = Boolean(project.liveUrl && project.liveUrl !== "#");
  const hasPlayStore = Boolean(project.playStoreUrl);
  if (!hasLive && !hasPlayStore) return null;

  return (
    <div className="flex flex-wrap gap-3 pt-2">
      {hasLive && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-sm border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          <ExternalLink className="h-4 w-4" />
          Live Link
        </a>
      )}
      {hasPlayStore && (
        <a
          href={project.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-sm border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          <ExternalLink className="h-4 w-4" />
          Google Play
        </a>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  expanded,
  onToggle,
}: {
  project: Project;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  const externalHref = project.playStoreUrl ?? project.liveUrl;
  const hasExternalLink = Boolean(externalHref && externalHref !== "#" && !project.comingSoon);
  const hasExpandableContent = Boolean(
    project.details || project.liveUrl || project.playStoreUrl,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group relative border border-border bg-card transition-colors duration-500 hover:bg-muted"
      data-testid={`project-card-${project.id}`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full flex-col items-start justify-between gap-6 p-8 text-left md:flex-row md:items-center md:p-12"
        aria-expanded={expanded}
      >
        <motion.div className="max-w-2xl flex-1" whileHover={{ y: -2 }}>
          <motion.div className="mb-3 flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-semibold text-foreground transition-colors group-hover:opacity-90 md:text-3xl">
              {project.title}
            </h3>
            {project.comingSoon && (
              <span className="rounded-full border border-border bg-muted px-3 py-0.5 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                Coming Soon
              </span>
            )}
          </motion.div>
          <p className="mb-6 font-light leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-3">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="flex shrink-0 items-center gap-3 self-end md:self-center">
          {hasExternalLink && (
            <a
              href={externalHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:border-foreground hover:bg-muted hover:text-foreground"
              aria-label={
                project.playStoreUrl ? "View on Google Play" : "View project"
              }
            >
              <ArrowUpRight className="h-5 w-5" />
            </a>
          )}
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-full border border-border text-muted-foreground transition-transform duration-300 ${expanded ? "rotate-180" : ""
              }`}
          >
            <ChevronDown className="h-5 w-5" />
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && hasExpandableContent && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border"
          >
            <div className="space-y-4 px-8 pb-8 pt-4 md:px-12 md:pb-10">
              {project.details && (
                <p className="font-light leading-relaxed text-muted-foreground">
                  {project.details}
                </p>
              )}
              <ProjectLinks project={project} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ProjectSection({
  title,
  subtitle,
  projects,
  idPrefix,
}: {
  title: string;
  subtitle?: string;
  projects: Project[];
  idPrefix: string;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <motion.div className="mb-20 last:mb-0 md:mb-28">
      <div className="mb-10 md:mb-14">
        <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 max-w-2xl font-light text-muted-foreground">{subtitle}</p>
        )}
      </div>
      <div className="flex flex-col gap-6 md:gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            expanded={expandedId === `${idPrefix}-${project.id}`}
            onToggle={() =>
              setExpandedId((prev) =>
                prev === `${idPrefix}-${project.id}`
                  ? null
                  : `${idPrefix}-${project.id}`,
              )
            }
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-border py-32 md:py-48">
      <div className="container mx-auto max-w-5xl px-6 md:px-12">
        <div className="mb-16 md:mb-20">
          <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Selected Works
          </h2>
        </div>

        <ProjectSection
          title="Personal Projects"
          subtitle="Solo builds across fitness, analytics, education, and community tools."
          projects={personalProjects}
          idPrefix="personal"
        />

        <ProjectSection
          title="Team Projects"
          subtitle="Collaborations shipped with product, design, and engineering teams."
          projects={teamProjects}
          idPrefix="team"
        />
      </div>
    </section>
  );
}
