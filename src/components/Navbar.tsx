import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import { getMailtoUrl, openMailbox } from "../utils/mailHelper";
import { FiMenu, FiX, FiArrowUpRight, FiMail, FiSun, FiMoon } from "react-icons/fi";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  hideBrand?: boolean;
}

export function Navbar({ isDark, onToggleTheme, hideBrand = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["hero", "about", "skills", "projects", "experience", "contact"];
      const scrollPos = window.scrollY + 160;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none transition-all">
      <div className="max-w-5xl mx-auto pointer-events-auto">
        <nav
          className={`flex items-center justify-between px-4 sm:px-5 py-2.5 rounded-full border transition-colors duration-200 ${
            scrolled
              ? "bg-[#F4FEFF]/95 dark:bg-[#070B14]/95 border-[#A9C0E0]/60 dark:border-[#A9C0E0]/20 md:backdrop-blur-md shadow-lg dark:shadow-xl"
              : "bg-white/90 dark:bg-[#0D1322]/90 border-[#A9C0E0]/50 dark:border-[#A9C0E0]/15 shadow-sm dark:shadow-none"
          }`}
        >
          {/* Brand Mark (hidden during SplashIntro flight so the intro name lands in its exact place) */}
          <a
            id="navbar-brand-mark"
            href="#hero"
            className={`flex items-center gap-2.5 sm:gap-3 group shrink-0 transition-opacity duration-150 ${
              hideBrand ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center font-display font-bold text-xs group-hover:bg-brand-hover transition-colors">
              SK
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display font-semibold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-brand dark:group-hover:text-white transition-colors leading-tight">
                Sai Krishna
              </span>
              <span className="text-[10px] font-mono text-zinc-500 hidden xs:inline leading-none">
                Software Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 text-xs font-mono font-medium rounded-full transition-colors ${
                    isActive
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-zinc-100 dark:bg-white/10 border border-zinc-200 dark:border-white/15 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Action CTAs + Theme Toggle + Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to white theme" : "Switch to black theme"}
              title={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="p-2 rounded-full border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/25 transition-colors cursor-pointer"
            >
              {isDark ? <FiSun size={14} /> : <FiMoon size={14} />}
            </button>

            <a
              href={getMailtoUrl(personalInfo.email)}
              onClick={(e) => {
                e.preventDefault();
                openMailbox(personalInfo.email);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 transition-colors cursor-pointer"
            >
              <FiMail className="text-brand dark:text-brand-light" />
              <span>Email</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-brand hover:bg-brand-hover text-white font-display font-medium text-xs transition-colors"
            >
              <span>Hire Me</span>
              <FiArrowUpRight size={13} />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-full text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile Slide-Down Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-2 p-4 rounded-2xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#070B14] shadow-2xl flex flex-col gap-2 md:hidden"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15">
                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                  Menu
                </span>
                <span className="text-[11px] font-mono text-brand dark:text-brand-light">
                  Full-Stack Software Engineer
                </span>
              </div>

              <div className="flex flex-col gap-1 py-1">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-xl text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-brand dark:hover:text-brand-light transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <FiArrowUpRight className="text-zinc-400 dark:text-zinc-500 text-xs" />
                  </a>
                ))}
              </div>

              <div className="pt-2 border-t border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 flex items-center gap-2">
                <a
                  href={getMailtoUrl(personalInfo.email)}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    openMailbox(personalInfo.email);
                  }}
                  className="flex-1 py-2 rounded-xl text-center text-xs font-mono text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-white/5 border border-[#A9C0E0]/45 dark:border-[#A9C0E0]/15 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {personalInfo.email}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
