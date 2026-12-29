import { cn } from "@/lib/utils";

export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" className={onDark ? "fill-navy-foreground/10" : "fill-primary"} />
        <path
          d="M9 10.5h14M9 16h9M9 21.5h5"
          className="stroke-primary-foreground"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="22" cy="20.5" r="3.6" className={onDark ? "fill-teal-bright" : "fill-teal"} />
      </svg>
      <span className={cn("font-display text-lg font-bold tracking-tight", onDark ? "text-navy-foreground" : "text-foreground")}>
        ScopeCraft
      </span>
    </span>
  );
}
