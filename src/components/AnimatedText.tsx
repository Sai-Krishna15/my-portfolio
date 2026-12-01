import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedHeadingProps {
  children: string;
  className?: string;
  highlightWords?: string[];
  highlightColor?: string;
}

export function AnimatedHeading({
  children,
  className = "",
  highlightWords = [],
  highlightColor = "text-brand dark:text-brand-light",
}: AnimatedHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const words = children.split(" ");

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const wordSpans = el.querySelectorAll(".gsap-word");
      gsap.fromTo(
        wordSpans,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.04,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, headingRef);

    return () => ctx.revert();
  }, [children]);

  return (
    <h2
      ref={headingRef}
      className={`font-display font-bold tracking-tight ${className}`}
    >
      {words.map((word, i) => {
        const isHighlight = highlightWords.some((hw) =>
          word.toLowerCase().includes(hw.toLowerCase())
        );
        return (
          <span
            key={i}
            className={`gsap-word inline-block mr-[0.25em] will-change-transform ${
              isHighlight ? highlightColor : ""
            }`}
          >
            {word}
          </span>
        );
      })}
    </h2>
  );
}

const ROLES = [
  "Full-Stack Software Engineer",
  "Knowledge Graph & DevAtlas Architect",
  "React.js & Node.js Specialist",
  "Real-Time Socket.IO & Distributed Systems",
  "SQL Query Optimization & Database Engineer",
];

export function TypewriterRole() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = ROLES[currentRoleIndex];

    if (!isDeleting && displayText === fullText) {
      const pauseTimer = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && displayText === "") {
      const pauseBeforeNext = setTimeout(() => {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 300);
      return () => clearTimeout(pauseBeforeNext);
    }

    const speed = isDeleting ? 28 : 55;
    const timer = setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting
          ? fullText.substring(0, prev.length - 1)
          : fullText.substring(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex]);

  return (
    <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium min-h-[26px]">
      <span className="text-brand dark:text-brand-light font-mono">&gt;</span>
      <span className="text-zinc-900 dark:text-zinc-200 font-medium">{displayText}</span>
      <span className="w-[2px] h-4 bg-brand dark:bg-brand-light inline-block animate-pulse" />
    </div>
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
