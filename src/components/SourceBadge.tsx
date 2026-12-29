import { FlaskConical, Sparkles } from "lucide-react";
import type { AnalysisSource } from "@/lib/scope-types";
import { cn } from "@/lib/utils";

export function SourceBadge({ source, className }: { source: AnalysisSource; className?: string }) {
  const demo = source === "demo";
  return (
    <span
      data-testid="source-badge"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        demo ? "border-unclear/25 bg-unclear-soft text-unclear" : "border-teal/25 bg-teal-soft text-confirmed",
        className,
      )}
    >
      {demo ? <FlaskConical className="size-3.5" /> : <Sparkles className="size-3.5" />}
      {demo ? "Demo data" : "AI analysis"}
    </span>
  );
}

export function DemoNotice() {
  return (
    <div className="rounded-lg border border-unclear/25 bg-unclear-soft px-4 py-3 text-sm text-unclear">
      <strong className="font-semibold">You're viewing demo data.</strong> This is a pre-written sample, not an AI
      analysis. Paste your own request on the Analyse page to get a real one.
    </div>
  );
}
