import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData, type ProjectItem } from "../data/portfolioData";
import { AnimatedHeading, ScrollReveal } from "./AnimatedText";
import { SectionParallaxWatermark } from "./SectionParallaxWatermark";
import {
  FiCheckCircle,
  FiTrendingUp,
  FiLayers,
  FiBriefcase,
  FiCalendar,
  FiExternalLink,
  FiShare2,
} from "react-icons/fi";
import {
  SiReact,
  SiNodedotjs,
  SiPostgresql,
  SiRedis,
  SiTailwindcss,
  SiSocketdotio,
  SiOpenai,
  SiPython,
  SiRedux,
  SiExpo,
} from "react-icons/si";

// Map tech names to icons
const techIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "React.js": SiReact,
  "Node.js": SiNodedotjs,
  "PostgreSQL": SiPostgresql,
  "Redis": SiRedis,
  "Tailwind CSS": SiTailwindcss,
  "Socket.IO": SiSocketdotio,
  "OpenAI API": SiOpenai,
  "Python": SiPython,
  "React Native": SiReact,
  "Redux": SiRedux,
  "Expo": SiExpo,
  "Shadcn UI": SiReact,
  "TypeORM": SiPostgresql,
  "React Query": SiReact,
  "Graph Database": FiShare2,
};

// Clean Editorial Project Card (zero JS tilt overhead for buttery 60fps scroll)
function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.22 }}
      className={`surface-card p-5 sm:p-7 rounded-2xl flex flex-col justify-between group relative ${
        project.id === "devatlas"
          ? "border-brand/30 dark:border-brand-light/30"
          : "border-white/[0.08] hover:border-white/20"
      }`}
    >
      <div>
        {/* Top Header: Category, Badge & Period */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15">
          <div className="flex items-center gap-2">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                project.id === "devatlas" ? "bg-brand dark:bg-brand-light" : "bg-zinc-400 dark:bg-zinc-500"
              }`}
            />
            <span className="text-xs font-mono uppercase tracking-wider text-brand dark:text-brand-light">
              {project.category}
            </span>
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              {project.badge}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500">
            <FiCalendar size={12} />
            <span>{project.period}</span>
          </div>
        </div>

        {/* Title & Organization */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-xl sm:text-2xl text-zinc-950 dark:text-zinc-100 group-hover:text-brand dark:group-hover:text-brand-light transition-colors">
            {project.title}
          </h3>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand/10 dark:bg-brand-light/10 hover:bg-brand/20 dark:bg-brand-light/20 border border-brand/25 dark:border-brand-light/30 text-brand dark:text-brand-light text-xs font-mono transition-colors w-fit shrink-0"
            >
              <span>Live Platform</span>
              <FiExternalLink size={12} />
            </a>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-3">
          <FiBriefcase className="text-brand dark:text-brand-light" />
          <span>{project.organization}</span>
        </div>

        {/* Description */}
        <p className="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Use Case / Why Graph DB Banner for DevAtlas */}
        {project.useCase && (
          <div className="mb-4 p-3 rounded-xl bg-[#F4FEFF] dark:bg-[#070B14] border border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12 text-xs text-zinc-700 dark:text-zinc-300 space-y-1">
            <div className="font-mono text-brand dark:text-brand-light font-semibold flex items-center gap-1.5">
              <FiShare2 size={13} /> Architecture & Use Case
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-[11px]">
              {project.useCase}
            </p>
          </div>
        )}

        {/* Quantifiable Impact Metrics Banner */}
        <div className="mb-4 p-3 rounded-xl bg-[#F4FEFF] dark:bg-[#070B14] border border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12 flex items-center gap-2.5">
          <FiTrendingUp className="text-brand dark:text-brand-light text-base shrink-0" />
          <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-200">
            {project.metrics}
          </span>
        </div>

        {/* Key Architectural Accomplishments */}
        <div className="space-y-1.5 mb-5">
          <span className="text-[10px] sm:text-[11px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">
            Engineered Highlights
          </span>
          {project.highlights.map((item, i) => (
            <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              <FiCheckCircle className="text-brand dark:text-brand-light shrink-0 mt-0.5" size={13} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Pills & Action Footer */}
      <div className="pt-4 border-t border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech, i) => {
            const TechIcon = techIconMap[tech] || FiLayers;
            return (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#F4FEFF] dark:bg-[#070B14] border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-zinc-700 dark:text-zinc-300"
              >
                <TechIcon className="text-brand dark:text-brand-light text-xs" />
                {tech}
              </span>
            );
          })}
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-xs font-mono text-brand dark:text-brand-light hover:text-brand-hover dark:hover:text-brand-light transition-colors"
          >
            Launch on Render ↗
          </a>
        )}
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Platforms", shortLabel: "All" },
    { id: "Knowledge Graph", label: "DevAtlas (Graph)", shortLabel: "DevAtlas" },
    { id: "Full-Stack SaaS", label: "SaaS Analytics", shortLabel: "SaaS" },
    { id: "Social & Messaging", label: "Real-Time Chat", shortLabel: "Chat" },
    { id: "Mobile & Real-Time", label: "Mobile Apps", shortLabel: "Mobile" },
    { id: "AI Integration", label: "AI Integration", shortLabel: "AI" },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative w-full min-w-0 py-14 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Background Parallax Outline Typography */}
      <SectionParallaxWatermark
        text="SYSTEMS"
        tag="PRODUCTION PLATFORMS"
        direction="left-to-right"
        topOffset="top-6 sm:top-10"
      />

      {/* Editorial Header */}
      <div className="flex flex-col items-center text-center mb-6 max-w-2xl mx-auto px-4">
        <ScrollReveal>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 block mb-2.5">
            03 / Selected Work
          </span>
        </ScrollReveal>

        <AnimatedHeading
          className="text-3xl sm:text-4xl text-zinc-950 dark:text-zinc-100 mb-2"
          highlightWords={["Production", "Systems"]}
          highlightColor="text-brand dark:text-brand-light"
        >
          Featured Production Systems
        </AnimatedHeading>

        <ScrollReveal delay={0.1}>
          <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
            From developer knowledge graph traversals to high-concurrency SaaS analytics and real-time chat engines.
          </p>
        </ScrollReveal>
      </div>

      {/* Filter Tabs: Sleek Horizontal Scroll Tab Bar */}
      <div className="w-full max-w-4xl mx-auto mt-6 mb-8 sm:mb-10 px-2 sm:px-4">
        <div
          role="tablist"
          aria-label="Project Categories"
          className="w-full overflow-x-auto no-scrollbar border-b border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15"
        >
          <div className="flex items-center gap-1 sm:gap-2 w-max min-w-full justify-start md:justify-center px-1">
            {categories.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={(e) => {
                    setActiveCategory(tab.id);
                    e.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                  className={`relative px-4 py-3 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer shrink-0 whitespace-nowrap border-b-2 -mb-px ${
                    isActive
                      ? "border-brand dark:border-brand-light text-zinc-950 dark:text-white"
                      : "border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
