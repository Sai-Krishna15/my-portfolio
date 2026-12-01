import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experienceData } from "../data/portfolioData";
import { AnimatedHeading, ScrollReveal } from "./AnimatedText";
import { SectionParallaxWatermark } from "./SectionParallaxWatermark";
import {
  FiBriefcase,
  FiCalendar,
  FiMapPin,
  FiCheckCircle,
  FiUsers,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const line = progressLineRef.current;
    if (!timeline || !line) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          force3D: true,
          scrollTrigger: {
            trigger: timeline,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        timeline.querySelectorAll(".exp-card"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.12,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: timeline,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      className="relative w-full min-w-0 py-14 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Background Parallax Outline Typography */}
      <SectionParallaxWatermark
        text="CAREER"
        tag="PROFESSIONAL TIMELINE"
        direction="right-to-left"
        topOffset="top-6 sm:top-10"
      />

      {/* Editorial Section Header */}
      <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
        <ScrollReveal>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 block mb-2.5">
            04 / Experience
          </span>
        </ScrollReveal>

        <AnimatedHeading
          className="text-3xl sm:text-4xl text-zinc-950 dark:text-zinc-100 max-w-2xl mb-2"
          highlightWords={["Engineering", "Roles"]}
          highlightColor="text-brand dark:text-brand-light"
        >
          Professional Engineering Roles
        </AnimatedHeading>

        <ScrollReveal delay={0.1}>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-xl text-xs sm:text-sm leading-relaxed">
            Demonstrated track record shipping real-time messaging, data analytics dashboards, and mobile applications in product engineering teams.
          </p>
        </ScrollReveal>
      </div>

      {/* Experience Cards Timeline */}
      <div ref={timelineRef} className="relative max-w-4xl mx-auto">
        {/* Static Track Line */}
        <div className="absolute top-4 left-3 sm:left-4.5 bottom-4 w-px bg-zinc-200 dark:bg-white/[0.08]" />
        {/* GSAP ScrollTrigger Animated Progress Line */}
        <div
          ref={progressLineRef}
          className="absolute top-4 left-3 sm:left-4.5 bottom-4 w-0.5 bg-gradient-to-b from-blue-600 dark:from-blue-500 via-blue-500 dark:via-blue-400 to-transparent will-change-transform"
        />

        <div className="space-y-6 sm:space-y-8">
          {experienceData.map((exp, index) => (
            <div key={index} className="exp-card relative pl-8 sm:pl-12 group">
              {/* Timeline Indicator Dot */}
              <div className="absolute left-3 sm:left-4.5 top-2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#F4FEFF] dark:bg-[#070B14] border-2 border-brand dark:border-brand-light z-10">
                <div className="w-1.5 h-1.5 rounded-full bg-brand dark:bg-brand-light absolute inset-0 m-auto" />
              </div>

              {/* Content Card */}
              <div className="surface-card p-5 sm:p-7 rounded-2xl">
                {/* Header: Role, Company, Period & Location */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 pb-3 mb-3 border-b border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15">
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-zinc-950 dark:text-zinc-100 group-hover:text-brand dark:group-hover:text-brand-light transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono mt-0.5">
                      <span className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200 font-semibold">
                        <FiBriefcase className="text-brand dark:text-brand-light" /> {exp.company}
                      </span>
                      <span className="text-zinc-300 dark:text-zinc-600">/</span>
                      <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                        <FiUsers size={12} /> {exp.team}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-zinc-700 dark:text-zinc-300">
                      <FiCalendar size={12} /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-zinc-500">
                      <FiMapPin size={11} className="text-zinc-400 dark:text-zinc-500" /> {exp.location}
                    </span>
                  </div>
                </div>

                {/* Role Summary */}
                <p className="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-4">
                  {exp.summary}
                </p>

                {/* Accomplishments Bullet Points */}
                <div className="space-y-2 mb-4">
                  {exp.points.map((point, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                    >
                      <FiCheckCircle className="text-brand dark:text-brand-light shrink-0 mt-0.5" size={13} />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills Footer */}
                <div className="pt-3 border-t border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 flex flex-wrap gap-1.5">
                  {exp.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[#F4FEFF] dark:bg-[#070B14] border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-zinc-600 dark:text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
