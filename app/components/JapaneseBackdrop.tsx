const PETALS = [
  { left: "10%", delay: "0s", duration: "22s", size: "w-2 h-1.5" },
  { left: "26%", delay: "6s", duration: "26s", size: "w-1.5 h-1" },
  { left: "48%", delay: "3s", duration: "24s", size: "w-2 h-1.5" },
  { left: "67%", delay: "9s", duration: "28s", size: "w-1.5 h-1" },
  { left: "82%", delay: "1.5s", duration: "23s", size: "w-2 h-1.5" },
  { left: "93%", delay: "11s", duration: "27s", size: "w-1.5 h-1" },
] as const;

export function JapaneseBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {/* Subtle Rising Sun / Vermilion Mist Glow */}
      <div className="absolute -top-28 right-[-6%] w-[440px] h-[440px] sm:w-[560px] sm:h-[560px] rounded-full bg-primary/[0.065] dark:bg-primary/[0.08] blur-[2px] border border-primary/[0.08]" />

      {/* Faint Secondary Ink Wash Circle (Bottom Left) */}
      <div className="absolute -bottom-40 -left-32 w-[480px] h-[480px] rounded-full bg-accent/[0.05] dark:bg-accent/[0.06] blur-3xl" />

      {/* Classic Seigaiha (Japanese Wave) Lattice Along Lower Horizon */}
      <div className="jp-seigaiha absolute inset-x-0 bottom-0 h-[48vh]" />

      {/* Delicate Shoji Side Guide Lines */}
      <div className="hidden xl:block absolute inset-y-0 left-8 w-px bg-border/60" />
      <div className="hidden xl:block absolute inset-y-0 right-8 w-px bg-border/60" />

      {/* Subtle Vertical Calligraphy Watermark (Right Margin) */}
      <div className="hidden 2xl:flex flex-col items-center gap-4 absolute top-1/2 -translate-y-1/2 right-3 text-muted-foreground/30 font-mono text-[11px] tracking-[0.45em] [writing-mode:vertical-rl]">
        <span>静寂と創造</span>
      </div>

      {/* Gentle Drifting Sakura / Vermilion Ink Petals */}
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
          className={`jp-petal absolute -top-4 rounded-full bg-primary/25 dark:bg-primary/35 ${petal.size}`}
        />
      ))}
    </div>
  );
}
