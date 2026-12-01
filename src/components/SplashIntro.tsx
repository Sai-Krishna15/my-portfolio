import { useEffect, useRef } from "react";
import gsap from "gsap";

interface SplashIntroProps {
  onComplete: () => void;
}

export function SplashIntro({ onComplete }: SplashIntroProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const brandGroupRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const brandGroup = brandGroupRef.current;
    if (!overlay || !brandGroup) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      // 1. Swiggy-style entrance reveal in center
      tl.fromTo(
        logoRef.current,
        { scale: 0.7, opacity: 0, y: 12 },
        { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.7)" }
      )
        .fromTo(
          nameRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
          "-=0.2"
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.35, ease: "power3.inOut" },
          "-=0.2"
        )
        .fromTo(
          subRef.current,
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
          "-=0.15"
        );

      // 2. Smoothly transition the SK + Name directly into the Navbar brand mark
      tl.add(() => {
        const target = document.getElementById("navbar-brand-mark");
        const sourceRect = brandGroup.getBoundingClientRect();

        if (target && sourceRect.width > 0) {
          const targetRect = target.getBoundingClientRect();
          const sourceCenterX = sourceRect.left + sourceRect.width / 2;
          const sourceCenterY = sourceRect.top + sourceRect.height / 2;
          const targetCenterX = targetRect.left + targetRect.width / 2;
          const targetCenterY = targetRect.top + targetRect.height / 2;

          const dx = targetCenterX - sourceCenterX;
          const dy = targetCenterY - sourceCenterY;
          const targetScale = Math.max(
            0.38,
            Math.min(0.55, targetRect.height / sourceRect.height)
          );

          gsap.to([lineRef.current, subRef.current], {
            opacity: 0,
            y: -8,
            duration: 0.22,
            ease: "power2.in",
          });

          gsap.to(brandGroup, {
            x: dx,
            y: dy,
            scale: targetScale,
            duration: 0.72,
            ease: "power3.inOut",
            force3D: true,
          });

          gsap.to(bgRef.current, {
            opacity: 0,
            duration: 0.52,
            delay: 0.2,
            ease: "power2.inOut",
          });
        } else {
          gsap.to(overlay, {
            yPercent: -100,
            duration: 0.6,
            ease: "power4.inOut",
          });
        }
      }, "+=0.25");

      // Hold timeline until morph finishes
      tl.to({}, { duration: 0.75 });
    }, overlayRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none pointer-events-none"
    >
      {/* Backdrop Curtain */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-[#F4FEFF] dark:bg-[#070B14]"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-md">
        {/* Morphing Brand Group (matches Navbar horizontal layout and flies directly into #navbar-brand-mark) */}
        <div
          ref={brandGroupRef}
          className="flex items-center gap-3.5 sm:gap-4 will-change-transform origin-center mb-3"
        >
          {/* Monogram Emblem */}
          <div
            ref={logoRef}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-brand text-[#F4FEFF] flex items-center justify-center font-display font-bold text-lg sm:text-xl shadow-lg shrink-0"
          >
            SK
          </div>

          {/* Name Reveal */}
          <div className="overflow-hidden">
            <h2
              ref={nameRef}
              className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#091326] dark:text-[#F4FEFF] whitespace-nowrap"
            >
              Sai Krishna
            </h2>
          </div>
        </div>

        {/* Accent Line */}
        <div
          ref={lineRef}
          className="w-24 h-0.5 bg-brand dark:bg-brand-light rounded-full my-3 origin-left"
        />

        {/* Role Tagline */}
        <p
          ref={subRef}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400"
        >
          Software Engineer · Systems Architect
        </p>
      </div>
    </div>
  );
}
