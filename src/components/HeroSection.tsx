import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HeroDevAtlasCard } from "./HeroDevAtlasCard";
import { HeroNegativeMaskHeader } from "./HeroNegativeMaskHeader";
import { TypewriterRole } from "./AnimatedText";
import { personalInfo } from "../data/portfolioData";
import { getMailtoUrl, openMailbox } from "../utils/mailHelper";
import {
  FiArrowDown,
  FiMail,
  FiLinkedin,
  FiMapPin,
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
} from "react-icons/si";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          force3D: true,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full min-w-0 pt-24 sm:pt-32 pb-8 sm:pb-12 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Profile, Value Proposition & Actions (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 text-left z-10">
          {/* Name & Role Label */}
          <div className="hero-stagger inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 bg-white dark:bg-[#0D1322] w-fit max-w-full shadow-sm dark:shadow-none">
            <span className="w-1.5 h-1.5 rounded-full bg-brand dark:bg-brand-light shrink-0" />
            <span className="font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Mohan Mani Sai Krishna Siginamsetty
            </span>
          </div>

          {/* Hero Negative Mask Header & Subtitle */}
          <div className="hero-stagger">
            <HeroNegativeMaskHeader />
            <div className="mt-3">
              <TypewriterRole />
            </div>
          </div>

          {/* Value Proposition Description */}
          <p className="hero-stagger text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl">
            Creator of <strong className="text-zinc-950 dark:text-zinc-100 font-semibold">DevAtlas</strong> (Developer Knowledge Graph Platform). Experienced in architecting SaaS analytics with 50–60% SQL query optimization, scaling Socket.IO feeds for 5,000+ active users, and designing multi-hop graph traversal systems.
          </p>

          {/* Contact Details Quick Bar */}
          <div className="hero-stagger flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <a
              href={getMailtoUrl(personalInfo.email)}
              onClick={(e) => {
                e.preventDefault();
                openMailbox(personalInfo.email);
              }}
              className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-300 hover:text-brand dark:hover:text-brand-light transition-colors cursor-pointer group"
              title="Click to open mailbox"
            >
              <FiMail className="text-brand dark:text-brand-light" />
              <span>{personalInfo.email}</span>
            </a>
            <span className="text-zinc-300 dark:text-zinc-700 hidden sm:inline">/</span>
            <span className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
              <FiMapPin className="text-zinc-400 dark:text-zinc-500" /> {personalInfo.location}
            </span>
          </div>

          {/* Action CTAs */}
          <div className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <a
              href={personalInfo.devAtlasLive}
              target="_blank"
              rel="noreferrer"
              className="group px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-display font-medium text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              Explore DevAtlas Live{" "}
              <FiExternalLink className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#projects"
              className="px-5 py-3 rounded-xl border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 hover:border-zinc-300 dark:hover:border-white/20 bg-white dark:bg-[#0D1322] hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white font-display text-sm transition-colors flex items-center justify-center gap-2"
            >
              <span>Production Work</span>
              <FiArrowDown size={14} />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 hover:border-zinc-300 dark:hover:border-white/20 bg-white dark:bg-[#0D1322] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors flex items-center justify-center"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
          </div>
        </div>

        {/* Right Column: Clean DevAtlas Architecture Card (5 cols) */}
        <div className="hero-stagger lg:col-span-5 w-full flex items-center justify-center">
          <HeroDevAtlasCard />
        </div>
      </div>

      {/* Verified Stack Bar */}
      <div className="hero-stagger pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider flex items-center gap-2">
          <FiShare2 className="text-brand dark:text-brand-light" /> Core Stack
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { name: "React.js", icon: SiReact },
            { name: "Node.js", icon: SiNodedotjs },
            { name: "PostgreSQL", icon: SiPostgresql },
            { name: "Redis", icon: SiRedis },
            { name: "Socket.IO", icon: SiSocketdotio },
            { name: "Tailwind CSS", icon: SiTailwindcss },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-[#0D1322] border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 text-xs font-mono text-zinc-700 dark:text-zinc-300"
              >
                <Icon className="text-brand dark:text-brand-light text-xs" />
                {item.name}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
