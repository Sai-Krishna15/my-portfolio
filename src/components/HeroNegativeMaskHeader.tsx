import { useRef, useEffect } from "react";
import gsap from "gsap";

export function HeroNegativeMaskHeader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskLayerRef = useRef<HTMLHeadingElement>(null);
  const isHoveredRef = useRef(false);

  // Smooth GSAP ambient spotlight sweep when not hovered (updates CSS vars directly, zero React re-renders)
  useEffect(() => {
    const maskEl = maskLayerRef.current;
    if (!maskEl) return;

    const proxy = { x: 25 };
    const tween = gsap.to(proxy, {
      x: 75,
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      onUpdate: () => {
        if (!isHoveredRef.current && maskLayerRef.current) {
          maskLayerRef.current.style.setProperty("--mx", `${proxy.x}%`);
          maskLayerRef.current.style.setProperty("--my", "50%");
        }
      },
    });

    return () => {
      tween.kill();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !maskLayerRef.current) return;
    isHoveredRef.current = true;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    maskLayerRef.current.style.setProperty("--mx", `${x}px`);
    maskLayerRef.current.style.setProperty("--my", `${y}px`);
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative select-none cursor-default py-1"
    >
      {/* Layer 1: Base Substrate */}
      <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-display font-bold text-zinc-300 dark:text-zinc-700 tracking-tight leading-[1.08] break-words">
        Transforming complex data into{" "}
        <span className="text-zinc-400 dark:text-zinc-600">real-time systems</span> &{" "}
        <span className="text-zinc-400 dark:text-zinc-600">knowledge graphs</span>.
      </h1>

      {/* Layer 2: Negative Mask Spotlight Reveal (driven via CSS custom properties, 0 re-renders) */}
      <h1
        ref={maskLayerRef}
        aria-hidden="true"
        className="absolute inset-0 py-1 text-3xl sm:text-5xl lg:text-[3.4rem] font-display font-bold text-zinc-950 dark:text-zinc-50 tracking-tight leading-[1.08] break-words pointer-events-none select-none"
        style={
          {
            "--mx": "35%",
            "--my": "50%",
            WebkitMaskImage:
              "radial-gradient(circle 220px at var(--mx) var(--my), black 35%, transparent 100%)",
            maskImage:
              "radial-gradient(circle 220px at var(--mx) var(--my), black 35%, transparent 100%)",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          } as React.CSSProperties
        }
      >
        Transforming complex data into{" "}
        <span className="text-brand dark:text-brand-light">real-time systems</span> &{" "}
        <span className="text-zinc-950 dark:text-zinc-100 underline decoration-brand/60 dark:decoration-brand-light/60 decoration-2 underline-offset-4">
          knowledge graphs
        </span>
        .
      </h1>
    </div>
  );
}
