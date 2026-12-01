import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personalInfo } from "../data/portfolioData";
import { AnimatedHeading, ScrollReveal } from "./AnimatedText";
import { SectionParallaxWatermark } from "./SectionParallaxWatermark";
import {
  FiZap,
  FiLayers,
  FiCode,
  FiCpu,
  FiMapPin,
  FiCheckCircle,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    icon: FiZap,
    title: "Graph & Relational Data Architecture",
    desc: "Architecting developer knowledge graphs (DevAtlas) with zero-join multi-hop traversals, and optimizing PostgreSQL queries by 50–60%.",
  },
  {
    icon: FiLayers,
    title: "Real-Time & Streaming Systems",
    desc: "Architecting low-latency WebSocket communication via Socket.IO for chat and live interactive collaboration across 5,000+ users.",
  },
  {
    icon: FiCode,
    title: "Frontend State & Performance",
    desc: "Eliminating redundant re-renders and network calls using React Query caching, normalized Redux, and Shadcn UI.",
  },
];

export function AboutSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".bento-item"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      className="relative w-full min-w-0 py-14 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Background Parallax Outline Typography */}
      <SectionParallaxWatermark
        text="PROFILE"
        tag="FULL-STACK ARCHITECTURE"
        direction="left-to-right"
        topOffset="top-6 sm:top-10"
      />

      {/* Editorial Section Header */}
      <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
        <ScrollReveal>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 block mb-2.5">
            01 / Profile
          </span>
        </ScrollReveal>

        <AnimatedHeading
          className="text-3xl sm:text-4xl text-zinc-950 dark:text-zinc-100 max-w-2xl leading-tight"
          highlightWords={["ownership", "measurable", "performance"]}
          highlightColor="text-brand dark:text-brand-light"
        >
          Engineering scalable products with end-to-end ownership & measurable performance.
        </AnimatedHeading>
      </div>

      {/* Bento Grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
      >
        {/* Card 1: Biography / Executive Summary (2 cols on lg) */}
        <div className="bento-item lg:col-span-2 surface-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-brand dark:text-brand-light">
                <FiCode size={17} />
              </div>
              <h3 className="font-display font-semibold text-lg text-zinc-950 dark:text-zinc-100">
                Background & Philosophy
              </h3>
            </div>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm mb-3">
              I am a Software Engineer specialized in React.js and Node.js with hands-on experience delivering production software for developer knowledge graph exploration (DevAtlas), high-concurrency real-time messaging, multi-tenant analytics dashboards, and AI-integrated applications.
            </p>
            <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-xs sm:text-sm">
              I am comfortable taking features end-to-end — from component architecture, clean state management, and responsive layouts to API design, database indexing, and query response time optimization.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12 text-xs font-mono text-zinc-700 dark:text-zinc-300">
            <span className="inline-flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900 px-3 py-1 rounded-md border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15">
              <FiCheckCircle className="text-brand dark:text-brand-light" /> React.js & Node.js
            </span>
            <span className="inline-flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900 px-3 py-1 rounded-md border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15">
              <FiCheckCircle className="text-brand dark:text-brand-light" /> PostgreSQL & Redis
            </span>
            <span className="inline-flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900 px-3 py-1 rounded-md border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15">
              <FiCheckCircle className="text-brand dark:text-brand-light" /> Socket.IO & Real-Time
            </span>
          </div>
        </div>

        {/* Card 2: Core Architecture Focus (1 col) */}
        <div className="bento-item surface-card p-5 sm:p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-brand dark:text-brand-light">
                <FiCpu size={17} />
              </div>
              <h3 className="font-display font-semibold text-base sm:text-lg text-zinc-950 dark:text-zinc-100">
                Architecture Focus
              </h3>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#F4FEFF] dark:bg-[#070B14] border border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand dark:bg-brand-light mt-1.5 shrink-0" />
                <span className="text-zinc-600 dark:text-zinc-300">
                  <strong className="text-zinc-950 dark:text-zinc-100 font-mono">Knowledge Graphs:</strong> Pointer adjacency & multi-hop traversals
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#F4FEFF] dark:bg-[#070B14] border border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand dark:bg-brand-light mt-1.5 shrink-0" />
                <span className="text-zinc-600 dark:text-zinc-300">
                  <strong className="text-zinc-950 dark:text-zinc-100 font-mono">SQL Optimization:</strong> 50–60% execution speedup via indexes
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#F4FEFF] dark:bg-[#070B14] border border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand dark:bg-brand-light mt-1.5 shrink-0" />
                <span className="text-zinc-600 dark:text-zinc-300">
                  <strong className="text-zinc-950 dark:text-zinc-100 font-mono">Real-Time Streams:</strong> Socket.IO & Redis sub-50ms latency
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
            <span>Specialization</span>
            <span className="text-zinc-900 dark:text-zinc-200 font-medium">Production Systems</span>
          </div>
        </div>

        {/* Card 3: Location & Mobility (1 col) */}
        <div className="bento-item surface-card p-5 sm:p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-brand dark:text-brand-light">
                <FiMapPin size={17} />
              </div>
              <span className="px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-zinc-700 dark:text-zinc-300 text-xs font-mono">
                Hyderabad, IN
              </span>
            </div>

            <h3 className="font-display font-semibold text-base sm:text-lg text-zinc-950 dark:text-zinc-100 mb-1">
              Location & Mobility
            </h3>
            <p className="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm mb-2">
              {personalInfo.location}
            </p>
            <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
              Seeking full-time Software Engineer positions. Open to on-site, hybrid, or remote opportunities.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12 text-xs font-mono text-zinc-500 flex items-center justify-between">
            <span>Work Mode</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-medium">Full-Time</span>
          </div>
        </div>

        {/* Card 4: Metrics Row (Spans full width 4 cols) */}
        <div className="bento-item col-span-1 md:col-span-3 lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {personalInfo.metrics.map((metric, i) => (
            <div
              key={i}
              className="surface-card p-4 sm:p-5 rounded-xl flex flex-col items-center text-center justify-center"
            >
              <div className="text-2xl sm:text-3xl font-display font-bold text-zinc-950 dark:text-zinc-100 mb-1 tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs font-mono text-brand dark:text-brand-light font-medium mb-0.5">
                {metric.label}
              </div>
              <div className="text-[11px] text-zinc-500 leading-tight">
                {metric.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Card 5: Engineering Pillars (Spans 4 cols) */}
        <div className="bento-item col-span-1 md:col-span-3 lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="surface-card p-5 sm:p-6 rounded-xl flex flex-col gap-2.5 group"
              >
                <div className="p-2 w-fit rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-brand dark:text-brand-light group-hover:border-brand/40 dark:border-brand-light/40 transition-colors">
                  <Icon size={17} />
                </div>
                <h4 className="font-display font-semibold text-base text-zinc-950 dark:text-zinc-100">
                  {pillar.title}
                </h4>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
