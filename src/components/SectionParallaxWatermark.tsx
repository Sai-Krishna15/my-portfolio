import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SectionParallaxWatermarkProps {
  text: string;
  direction?: "left-to-right" | "right-to-left";
  topOffset?: string;
  tag?: string;
}

export function SectionParallaxWatermark({
  text,
  direction = "left-to-right",
  topOffset = "top-6 sm:top-10",
  tag,
}: SectionParallaxWatermarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return;

    const ctx = gsap.context(() => {
      const fromX = direction === "left-to-right" ? -90 : 90;
      const toX = direction === "left-to-right" ? 90 : -90;

      gsap.fromTo(
        textEl,
        { x: fromX, opacity: 0.45 },
        {
          x: toX,
          opacity: 0.95,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [direction]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none -z-10 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
    >
      <div
        className={`absolute ${topOffset} left-0 right-0 w-full flex flex-col items-center justify-center`}
      >
        <div
          ref={textRef}
          className="flex flex-col items-center justify-center whitespace-nowrap will-change-transform"
        >
          {tag && (
            <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-[0.3em] uppercase text-brand/60 dark:text-brand-powder/60 mb-1">
              {tag}
            </span>
          )}
          <span className="text-7xl sm:text-9xl md:text-[11rem] lg:text-[13.5rem] font-black uppercase tracking-[0.12em] leading-none select-none watermark-stroke">
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}
