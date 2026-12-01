import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiZap, FiShare2, FiActivity, FiServer, FiLayers } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const TICKER_ITEMS = [
  { text: "DEVATLAS KNOWLEDGE GRAPH", icon: FiShare2 },
  { text: "ZERO-JOIN MULTI-HOP TRAVERSALS", icon: FiZap },
  { text: "5,000+ REAL-TIME WEBSOCKET FEEDS", icon: FiActivity },
  { text: "50–60% SQL QUERY SPEEDUP", icon: FiServer },
  { text: "REDIS IN-MEMORY ACCELERATION", icon: FiLayers },
  { text: "FULL-STACK GRAPH SYSTEMS", icon: FiZap },
];

export function KineticStackTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { xPercent: 0 },
        {
          xPercent: -15,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full py-3.5 overflow-hidden border-y border-[#A9C0E0]/40 dark:border-[#A9C0E0]/12 bg-[#F4FEFF]/80 dark:bg-[#0A101D] select-none my-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div
        ref={trackRef}
        className="flex items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-3 shrink-0">
              <Icon className="text-brand dark:text-brand-light/80 text-xs" />
              <span className="text-[11px] font-mono tracking-widest text-zinc-600 dark:text-zinc-400 uppercase font-medium">
                {item.text}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700 text-xs">/</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
