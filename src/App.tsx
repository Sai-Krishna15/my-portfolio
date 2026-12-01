import { useEffect, useState, useCallback } from "react";
import { flushSync } from "react-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BackgroundCanvas } from "./components/BackgroundCanvas";
import { CustomCursor } from "./components/CustomCursor";
import { SplashIntro } from "./components/SplashIntro";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { KineticStackTicker } from "./components/KineticStackTicker";
import { AboutSection } from "./components/AboutSection";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("portfolio-theme");
    return saved ? saved === "dark" : false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("portfolio-theme", "light");
    }
  }, [isDark]);

  // Smooth top-to-bottom page-tear transition when toggling Light / Dark theme
  const handleToggleTheme = useCallback(() => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (!doc.startViewTransition) {
      setIsDark((prev) => !prev);
      return;
    }

    const root = document.documentElement;
    root.classList.add("theme-transitioning");

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setIsDark((prev) => {
          const next = !prev;
          if (next) {
            root.classList.add("dark");
          } else {
            root.classList.remove("dark");
          }
          return next;
        });
      });
    });

    transition.finished.finally(() => {
      root.classList.remove("theme-transitioning");
    });
  }, []);

  useEffect(() => {
    // Initialize Lenis smooth scroll and sync directly with GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F4FEFF] dark:bg-[#070B14] text-[#091326] dark:text-[#F4FEFF] overflow-x-hidden selection:bg-brand/20 selection:text-brand dark:selection:text-brand-powder transition-colors duration-200">
      {/* Swiggy-style Animated Name Splash Intro */}
      {showSplash && <SplashIntro onComplete={() => setShowSplash(false)} />}

      {/* Enriched Lightweight CSS Architectural Backdrop */}
      <BackgroundCanvas />

      {/* Sleek GSAP Cursor for desktop pointer devices */}
      <CustomCursor />

      {/* Sticky Header Navigation with Black/White Theme Toggle */}
      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        hideBrand={showSplash}
      />

      {/* Main Sections */}
      <main className="relative z-10 flex flex-col">
        <HeroSection />
        <KineticStackTicker />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
