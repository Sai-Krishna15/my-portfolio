export function BackgroundCanvas() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Crisp architectural grid */}
      <div className="absolute inset-0 bg-architectural-grid opacity-90" />

      {/* Fine radial dot matrix layer */}
      <div
        className="absolute inset-0 opacity-60 dark:opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(var(--dot-color) 1.25px, transparent 1.25px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Top ambient Royal Blue (#0E2F76) / Powder Blue (#A9C0E0) wash */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1040px] h-[560px] rounded-full opacity-55 dark:opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(169, 192, 224, 0.55) 0%, rgba(14, 47, 118, 0.22) 48%, transparent 72%)",
        }}
      />

      {/* Bottom-left subtle Powder Blue depth wash */}
      <div
        className="absolute bottom-0 -left-32 w-[680px] h-[480px] rounded-full opacity-40 dark:opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(169, 192, 224, 0.45) 0%, rgba(14, 47, 118, 0.14) 50%, transparent 72%)",
        }}
      />

      {/* Bottom-right subtle Royal Blue depth wash */}
      <div
        className="absolute -bottom-40 -right-32 w-[780px] h-[540px] rounded-full opacity-40 dark:opacity-45"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(14, 47, 118, 0.25) 0%, transparent 70%)",
        }}
      />

      {/* Architectural geometric rings (pure CSS transform, 0 JS overhead) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[880px] h-[880px] text-brand dark:text-brand-powder opacity-[0.12] dark:opacity-[0.14]">
        <svg viewBox="0 0 800 800" className="w-full h-full animate-spin-slow">
          <circle
            cx="400"
            cy="400"
            r="360"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="8 14"
          />
          <circle
            cx="400"
            cy="400"
            r="260"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="3 10"
          />
        </svg>
      </div>
    </div>
  );
}
