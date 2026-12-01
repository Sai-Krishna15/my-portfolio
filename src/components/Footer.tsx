import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Magnetic } from "./Magnetic";
import { personalInfo } from "../data/portfolioData";
import { getMailtoUrl, openMailbox } from "../utils/mailHelper";
import {
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUpRight,
  FiShare2,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_NAME = "SAI KRISHNA";

export function Footer() {
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".footer-char"),
        { y: 55, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.035,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        }
      );
    }, wordmarkRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      handle: "in/mohanmanisaikrishna",
      url: personalInfo.linkedin,
      icon: FiLinkedin,
    },
    {
      name: "GitHub",
      handle: "@Sai-Krishna15",
      url: personalInfo.github,
      icon: FiGithub,
    },
    {
      name: "Direct Email",
      handle: personalInfo.email,
      url: getMailtoUrl(personalInfo.email),
      isEmail: true,
      icon: FiMail,
    },
  ];

  return (
    <footer className="relative pt-16 pb-6 px-4 sm:px-8 border-t border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 bg-[#F4FEFF] dark:bg-[#070B14] transition-colors duration-200 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-brand dark:text-brand-light font-semibold block mb-1.5">
              Software Engineering & Architecture
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-zinc-950 dark:text-white">
              Let’s Connect & Collaborate
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm mt-1 max-w-xl">
              Reach out directly via LinkedIn, GitHub, or email. Open to high-impact engineering teams worldwide.
            </p>
          </div>

          <a
            href={personalInfo.devAtlasLive}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0D1322] border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 hover:border-brand/40 dark:hover:border-brand-powder/40 text-xs font-mono text-zinc-800 dark:text-zinc-200 hover:text-brand dark:hover:text-brand-light transition-colors shrink-0"
          >
            <FiShare2 className="text-brand dark:text-brand-light" />
            <span>Explore DevAtlas Live</span>
            <FiArrowUpRight size={13} />
          </a>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Magnetic key={item.name} strength={12}>
                <a
                  href={item.url}
                  target={item.url.startsWith("http") ? "_blank" : undefined}
                  rel={item.url.startsWith("http") ? "noreferrer" : undefined}
                  onClick={(e) => {
                    if (item.isEmail) {
                      e.preventDefault();
                      openMailbox(personalInfo.email);
                    }
                  }}
                  className="group relative p-5 rounded-2xl surface-card flex flex-col justify-between gap-4 cursor-pointer hover:border-brand/40 dark:hover:border-brand-powder/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 bg-zinc-100 dark:bg-zinc-900 text-brand dark:text-brand-light">
                        <Icon size={17} />
                      </div>
                      <span className="font-display font-semibold text-sm text-zinc-950 dark:text-white group-hover:text-brand dark:group-hover:text-brand-light transition-colors">
                        {item.name}
                      </span>
                    </div>

                    <FiArrowUpRight className="text-zinc-400 group-hover:text-brand dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>

                  <div className="pt-2 border-t border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12 font-mono text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                    {item.handle}
                  </div>
                </a>
              </Magnetic>
            );
          })}
        </div>

        {/* Copyright & Back to Top */}
        <div className="pt-8 border-t border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span className="text-zinc-800 dark:text-zinc-300 font-semibold">
              © {new Date().getFullYear()} {personalInfo.fullName}
            </span>
            <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">/</span>
            <span>Software Engineer · Full-Stack Systems</span>
            <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">/</span>
            <span>{personalInfo.location}</span>
          </div>

          <Magnetic strength={15}>
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 px-4 py-2 rounded-full border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 hover:border-brand/40 dark:hover:border-brand-powder/40 bg-white dark:bg-[#0D1322] text-zinc-700 dark:text-zinc-300 hover:text-brand dark:hover:text-brand-light text-xs font-mono transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <FiArrowUp className="transition-transform group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Modern Full-Width Start-to-End Typographic Footer Wordmark */}
      <div
        ref={wordmarkRef}
        className="w-full mt-10 pt-2 pb-1 overflow-hidden select-none"
      >
        <div className="w-full flex items-center justify-between flex-nowrap whitespace-nowrap">
          {FOOTER_NAME.split("").map((char, idx) => (
            <span
              key={idx}
              className="footer-char inline-block font-display font-black uppercase leading-[0.84] text-[13.2vw] bg-gradient-to-b from-brand/35 via-brand/15 to-transparent dark:from-brand-powder/35 dark:via-brand-powder/15 dark:to-transparent bg-clip-text text-transparent transition-transform duration-300 hover:-translate-y-1.5 will-change-transform"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
