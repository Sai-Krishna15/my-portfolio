import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillsCategories, type SkillCategory } from "../data/portfolioData";
import { AnimatedHeading, ScrollReveal } from "./AnimatedText";
import { SectionParallaxWatermark } from "./SectionParallaxWatermark";
import {
  FiLayers,
  FiServer,
  FiSmartphone,
  FiCloud,
  FiCheckCircle,
  FiShare2,
  FiZap,
} from "react-icons/fi";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiRedis,
  SiSocketdotio,
  SiPython,
  SiExpo,
  SiOpenai,
  SiAmazonwebservices,
  SiGit,
  SiPostman,
  SiJira,
} from "react-icons/si";

// Map skill IDs to icons
const skillIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  react: SiReact,
  javascript: SiJavascript,
  tailwind: SiTailwindcss,
  "react-query": SiReact,
  redux: SiRedux,
  "html-css": SiHtml5,
  shadcn: SiReact,
  node: SiNodedotjs,
  express: SiExpress,
  postgres: SiPostgresql,
  redis: SiRedis,
  "socket-io": SiSocketdotio,
  typeorm: SiPostgresql,
  "rest-apis": FiServer,
  "graph-db": FiShare2,
  "react-native": SiReact,
  expo: SiExpo,
  openai: SiOpenai,
  python: SiPython,
  render: FiCloud,
  aws: SiAmazonwebservices,
  git: SiGit,
  postman: SiPostman,
  jira: SiJira,
};

export function SkillsSection() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const activeCategory: SkillCategory = skillsCategories[activeCategoryIndex];
  const [selectedSkillId, setSelectedSkillId] = useState<string>(activeCategory.skills[0].id);

  // Measure radar container for responsive orbital radius
  const radarRef = useRef<HTMLDivElement>(null);
  const [radarWidth, setRadarWidth] = useState(480);

  useEffect(() => {
    if (!radarRef.current) return;
    const updateSize = () => {
      if (radarRef.current) {
        setRadarWidth(radarRef.current.clientWidth || 360);
      }
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(radarRef.current);
    window.addEventListener("resize", updateSize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  // Compute adaptive orbital radius so nodes never overflow on mobile
  const radius = Math.max(70, Math.min(radarWidth / 2 - 55, 140));

  // Find currently selected skill
  const currentSkill =
    activeCategory.skills.find((s) => s.id === selectedSkillId) ||
    activeCategory.skills[0];

  const categoryIcons = [FiLayers, FiServer, FiSmartphone, FiCloud];

  return (
    <section
      id="skills"
      className="relative w-full min-w-0 py-14 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Background Parallax Outline Typography */}
      <SectionParallaxWatermark
        text="SKILLS"
        tag="CAPABILITIES & STACK"
        direction="right-to-left"
        topOffset="top-6 sm:top-10"
      />

      {/* Editorial Section Header */}
      <div className="flex flex-col items-center text-center mb-6 max-w-2xl mx-auto px-4">
        <ScrollReveal>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 block mb-2.5">
            02 / Capabilities
          </span>
        </ScrollReveal>

        <AnimatedHeading
          className="text-3xl sm:text-4xl text-zinc-950 dark:text-zinc-100 mb-2"
          highlightWords={["Skill", "Ecosystem"]}
          highlightColor="text-brand dark:text-brand-light"
        >
          Engineering Skill Ecosystem
        </AnimatedHeading>

        <ScrollReveal delay={0.1}>
          <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
            Production competencies across frontend architectures, real-time messaging, database query tuning, and knowledge graphs.
          </p>
        </ScrollReveal>
      </div>

      {/* Domain Navigation Tabs: Sleek Horizontal Scroll Tab Bar */}
      <div className="w-full max-w-4xl mx-auto mt-6 mb-8 sm:mb-10 px-2 sm:px-4">
        <div
          role="tablist"
          aria-label="Skill Categories"
          className="w-full overflow-x-auto no-scrollbar border-b border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15"
        >
          <div className="flex items-center gap-1 sm:gap-2 w-max min-w-full justify-start md:justify-center px-1">
            {skillsCategories.map((cat, idx) => {
              const Icon = categoryIcons[idx] || FiLayers;
              const isActive = activeCategoryIndex === idx;
              return (
                <button
                  key={cat.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={(e) => {
                    setActiveCategoryIndex(idx);
                    setSelectedSkillId(cat.skills[0].id);
                    e.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                  className={`relative flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer shrink-0 whitespace-nowrap border-b-2 -mb-px ${
                    isActive
                      ? "border-brand dark:border-brand-light text-zinc-950 dark:text-white"
                      : "border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  <Icon
                    size={14}
                    className={
                      isActive
                        ? "text-brand dark:text-brand-light shrink-0"
                        : "text-zinc-400 dark:text-zinc-500 shrink-0"
                    }
                  />
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Interactive Dual Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
        {/* Left Column: Spatial Technology Orbit (7 cols) */}
        <div className="lg:col-span-7 relative">
          <div
            ref={radarRef}
            className="relative w-full aspect-square max-w-[440px] mx-auto rounded-2xl surface-card p-4 sm:p-6 flex items-center justify-center overflow-hidden"
          >
            {/* Concentric Orbital Rings */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="absolute w-[86%] h-[86%] rounded-full border border-zinc-200 dark:border-white/[0.05]" />
              <div className="absolute w-[62%] h-[62%] rounded-full border border-zinc-200/80 dark:border-white/[0.06]" />
              <div className="absolute w-[38%] h-[38%] rounded-full border border-zinc-200/70 dark:border-white/[0.07]" />
            </div>

            {/* Center Core: Active Category Emblem */}
            <div className="relative z-10 w-16 h-16 sm:w-18 sm:h-18 rounded-xl bg-[#F4FEFF] dark:bg-[#070B14] border border-brand/30 dark:border-brand-light/30 flex flex-col items-center justify-center text-center">
              <span className="w-1.5 h-1.5 rounded-full bg-brand dark:bg-brand-light mb-1" />
              <span className="text-[9px] font-mono text-brand dark:text-brand-light uppercase font-semibold">
                ACTIVE
              </span>
              <span className="text-[8px] font-mono text-zinc-500 leading-tight">
                {activeCategory.title.split(" ")[0]}
              </span>
            </div>

            {/* Orbiting Technology Nodes with Responsive Radius */}
            {activeCategory.skills.map((skill, index) => {
              const count = activeCategory.skills.length;
              const angle = (index / count) * 2 * Math.PI - Math.PI / 2;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              const isSelected = skill.id === currentSkill.id;
              const Icon = skillIcons[skill.id] || FiZap;

              return (
                <div
                  key={skill.id}
                  onClick={() => setSelectedSkillId(skill.id)}
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  }}
                  className="absolute left-1/2 top-1/2 z-20 cursor-pointer group"
                >
                  <div
                    className={`relative p-2.5 sm:p-3 rounded-xl transition-all duration-200 flex items-center justify-center ${
                      isSelected
                        ? "bg-brand border-2 border-brand text-white scale-110 shadow-md"
                        : "bg-white dark:bg-[#070B14] border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 hover:border-brand/50 hover:scale-105"
                    }`}
                  >
                    <Icon
                      className={`text-lg transition-colors ${
                        isSelected
                          ? "text-white"
                          : "text-zinc-600 dark:text-zinc-400 group-hover:text-brand dark:group-hover:text-brand-light"
                      }`}
                    />
                  </div>

                  {/* Skill Label Tooltip */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-center whitespace-nowrap pointer-events-none">
                    <span
                      className={`text-[9px] sm:text-[11px] font-mono block transition-colors ${
                        isSelected
                          ? "text-zinc-950 dark:text-white font-semibold"
                          : "text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-200"
                      }`}
                    >
                      {skill.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-2.5 text-[11px] font-mono text-zinc-500">
            [Click any node to inspect implementation telemetry]
          </div>
        </div>

        {/* Right Column: Deep Specimen Architecture Telemetry Card (5 cols) */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSkill.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="surface-card p-5 sm:p-6 rounded-2xl relative overflow-hidden"
            >
              {/* Header: Skill Name, Brand Icon & Mastery Score */}
              <div className="flex items-start justify-between pb-3.5 mb-4 border-b border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-brand dark:text-brand-light">
                    {(() => {
                      const Icon = skillIcons[currentSkill.id] || FiZap;
                      return <Icon className="text-xl" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-zinc-950 dark:text-zinc-100">
                      {currentSkill.name}
                    </h3>
                    <span className="text-xs font-mono text-zinc-500">
                      {activeCategory.title}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-lg font-display font-bold text-zinc-950 dark:text-zinc-100 block">
                    {currentSkill.proficiencyScore}%
                  </span>
                  <span className="text-[10px] font-mono text-brand dark:text-brand-light uppercase">
                    {currentSkill.level}
                  </span>
                </div>
              </div>

              {/* Progress Line */}
              <div className="w-full h-1 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden mb-4">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${currentSkill.proficiencyScore}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="h-full bg-brand dark:bg-brand-light rounded-full"
                />
              </div>

              {/* Engineering Scope & Practical Note */}
              <div className="mb-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block mb-1">
                  Architecture Scope
                </span>
                <p className="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed bg-[#F4FEFF] dark:bg-[#070B14] p-3 rounded-xl border border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12">
                  {currentSkill.note}
                </p>
              </div>

              {/* Production Provenance: Platforms Shipped With This Tech */}
              <div className="mb-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block mb-1.5">
                  Shipped In
                </span>
                <div className="space-y-1">
                  {currentSkill.usedIn.map((platform, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                    >
                      <FiCheckCircle className="text-brand dark:text-brand-light shrink-0" size={12} />
                      <span>{platform}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Companion Tech Connections */}
              <div className="pt-3 border-t border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block mb-1.5">
                  Interconnected With
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentSkill.connections.map((conn) => (
                    <span
                      key={conn}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#F4FEFF] dark:bg-[#070B14] border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-zinc-600 dark:text-zinc-400"
                    >
                      #{conn}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Verified Skills Ticker Tape */}
      <div className="mt-8 sm:mt-10 pt-5 border-t border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            <FiShare2 className="text-brand dark:text-brand-light" /> Full Technology Index
          </span>
          <span className="text-xs font-mono text-zinc-500">
            20+ Verified Competencies
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {skillsCategories.flatMap((c) => c.skills).map((s) => {
            const Icon = skillIcons[s.id] || FiZap;
            return (
              <button
                key={s.id}
                onClick={() => {
                  const catIdx = skillsCategories.findIndex((c) =>
                    c.skills.some((sk) => sk.id === s.id)
                  );
                  if (catIdx !== -1) setActiveCategoryIndex(catIdx);
                  setSelectedSkillId(s.id);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-mono transition-colors cursor-pointer ${
                  s.id === currentSkill.id
                    ? "bg-brand border-brand text-white"
                    : "bg-white dark:bg-[#0D1322] border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-white/20 hover:text-zinc-950 dark:hover:text-zinc-100"
                }`}
              >
                <Icon className={s.id === currentSkill.id ? "text-white text-xs" : "text-brand dark:text-brand-light text-xs"} />
                <span>{s.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
