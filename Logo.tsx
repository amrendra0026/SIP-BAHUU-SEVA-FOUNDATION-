import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  variant?: "light" | "dark";
}

export function Logo({ className, showText = true, variant = "dark" }: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-navy";
  const subColor = variant === "light" ? "text-white/70" : "text-muted-foreground";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <LogoMark className="h-12 w-12 shrink-0" />
      {showText && (
        <div className="min-w-0 leading-tight">
          <div className={cn("font-display font-bold tracking-tight text-base sm:text-lg", textColor)}>
            BAHUU SEVA
          </div>
          <div className={cn("text-[10px] sm:text-xs uppercase tracking-[0.2em]", subColor)}>
            Foundation
          </div>
        </div>
      )}
    </div>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      aria-label="Bahuu Seva Foundation emblem"
    >
      <defs>
        <linearGradient id="lm-saffron" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.82 0.16 70)" />
          <stop offset="100%" stopColor="oklch(0.62 0.2 40)" />
        </linearGradient>
        <linearGradient id="lm-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.32 0.1 265)" />
          <stop offset="100%" stopColor="oklch(0.22 0.08 265)" />
        </linearGradient>
        <radialGradient id="lm-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="oklch(0.9 0.14 75 / 0.5)" />
          <stop offset="100%" stopColor="oklch(0.9 0.14 75 / 0)" />
        </radialGradient>
      </defs>

      {/* soft halo */}
      <circle cx="32" cy="32" r="30" fill="url(#lm-glow)" />

      {/* Ashoka-style ring (24 subtle spokes) */}
      <g stroke="url(#lm-navy)" strokeWidth="1.1" fill="none" opacity="0.7">
        <circle cx="32" cy="32" r="28" />
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 24;
          const round = (v: number) => Math.round(v * 100) / 100;
          const x1 = round(32 + Math.cos(a) * 24);
          const y1 = round(32 + Math.sin(a) * 24);
          const x2 = round(32 + Math.cos(a) * 28);
          const y2 = round(32 + Math.sin(a) * 28);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>

      {/* Cupping hands */}
      <path
        d="M14 42 C 14 32, 22 30, 26 34 L 32 40 L 38 34 C 42 30, 50 32, 50 42 C 50 48, 44 52, 38 52 L 26 52 C 20 52, 14 48, 14 42 Z"
        fill="url(#lm-navy)"
      />
      {/* Lotus flame */}
      <g>
        <path
          d="M32 14 C 28 22, 26 26, 26 32 C 26 36, 28 38, 32 38 C 36 38, 38 36, 38 32 C 38 26, 36 22, 32 14 Z"
          fill="url(#lm-saffron)"
        />
        <path
          d="M22 30 C 22 34, 24 38, 28 38 C 26 34, 26 30, 26 28 C 24 28, 22 28, 22 30 Z"
          fill="url(#lm-saffron)"
          opacity="0.85"
        />
        <path
          d="M42 30 C 42 34, 40 38, 36 38 C 38 34, 38 30, 38 28 C 40 28, 42 28, 42 30 Z"
          fill="url(#lm-saffron)"
          opacity="0.85"
        />
      </g>
    </svg>
  );
}
