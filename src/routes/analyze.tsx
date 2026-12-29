import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, FlaskConical, Loader2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { analyseRequest } from "@/lib/analysis.functions";
import { SAMPLE_ANALYSIS, SAMPLE_REQUEST } from "@/lib/sample-data";
import { MAX_REQUEST_LENGTH, MIN_REQUEST_LENGTH } from "@/lib/scope-types";
import { useScope } from "@/lib/scope-store";

const TITLE = "Analyse a client request — ScopeCraft";
const DESCRIPTION = "Paste a client's project request and let ScopeCraft find what is confirmed, unclear and missing.";

export const Route = createFileRoute("/analyze")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AnalyzePage,
});

const LOADING_STEPS = [
  "Reading the client request",
  "Sorting confirmed, unclear and missing requirements",
  "Writing questions for the client",
  "Drafting the project brief",
];

function AnalyzePage() {
  const { session, ready, startSession } = useScope();
  const navigate = useNavigate();
  const analyse = useServerFn(analyseRequest);
  const [text, setText] = useState("");
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    if (ready && !restored) {
      if (session && session.source === "ai") setText(session.requestText);
      setRestored(true);
    }
  }, [ready, restored, session]);

  const mutation = useMutation({
    mutationFn: (requestText: string) => analyse({ data: { text: requestText } }),
    onSuccess: (result, requestText) => {
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      startSession({ requestText, source: "ai", analysis: result.analysis });
      void navigate({ to: "/results" });
    },
    onError: () => toast.error("The analysis could not be completed. Please try again."),
  });

  const trimmed = text.trim();
  const tooShort = trimmed.length < MIN_REQUEST_LENGTH;
  const loading = mutation.isPending;

  const viewDemo = () => {
    startSession({ requestText: SAMPLE_REQUEST, source: "demo", analysis: SAMPLE_ANALYSIS });
    void navigate({ to: "/results" });
  };

  return (
    <AppShell
      title="Analyse a request"
      description="Paste what the client sent you — an email, a chat message or your call notes. ScopeCraft will do the sorting."
    >
      {loading ? (
        <LoadingPanel />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <form
            className="rounded-xl border bg-card p-4 shadow-card sm:p-6"
            onSubmit={(e) => {
              e.preventDefault();
              if (!tooShort) mutation.mutate(trimmed);
            }}
          >
            <label htmlFor="request" className="text-sm font-semibold">
              Client requirements
            </label>
            <Textarea
              id="request"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={MAX_REQUEST_LENGTH}
              placeholder="e.g. We need a new website for our studio with online booking. Hoping to launch before summer…"
              className="mt-2 min-h-72 resize-y text-base leading-relaxed sm:min-h-96"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>{tooShort && trimmed.length > 0 ? `Add a little more detail (at least ${MIN_REQUEST_LENGTH} characters).` : " "}</span>
              <span>
                {text.length.toLocaleString()} / {MAX_REQUEST_LENGTH.toLocaleString()}
              </span>
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button type="submit" variant="teal" size="lg" disabled={tooShort} className="h-11">
                <Sparkles /> Analyse Request
              </Button>
              <Button type="button" variant="outline" size="lg" className="h-11 px-4" onClick={() => setText(SAMPLE_REQUEST)}>
                Fill in a sample request
              </Button>
              {text ? (
                <Button type="button" variant="ghost" size="lg" className="h-11 px-4" onClick={() => setText("")}>
                  Clear
                </Button>
              ) : null}
            </div>
          </form>

          <aside className="space-y-4">
            <div className="rounded-xl border bg-card p-5">
              <h2 className="text-sm font-semibold">Tips for a better analysis</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>Paste the client's own words, unedited.</li>
                <li>Include every message in the thread.</li>
                <li>Add your call notes if you have them.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-unclear/25 bg-unclear-soft p-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-unclear">
                <FlaskConical className="size-4" /> Demo data
              </h2>
              <p className="mt-2 text-sm text-unclear">
                Want a quick look without using AI? Open a pre-written sample result, clearly labelled as demo.
              </p>
              <Button type="button" variant="outline" size="sm" className="mt-3 bg-card" onClick={viewDemo}>
                View demo result
              </Button>
            </div>
          </aside>
        </div>
      )}
    </AppShell>
  );
}

function LoadingPanel() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => Math.min(s + 1, LOADING_STEPS.length - 1)), 3500);
    return () => clearInterval(id);
  }, []);
  return (
    <div role="status" aria-live="polite" className="rounded-xl border bg-card px-6 py-12 shadow-card sm:px-10">
      <div className="mx-auto max-w-md">
        <div className="flex items-center gap-3">
          <Loader2 className="size-6 animate-spin text-teal" />
          <h2 className="text-xl font-semibold">Analysing your request…</h2>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">This usually takes 10–30 seconds. Please keep this page open.</p>
        <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-teal transition-all duration-700"
            style={{ width: `${((step + 1) / (LOADING_STEPS.length + 1)) * 100}%` }}
          />
        </div>
        <ul className="mt-6 space-y-3">
          {LOADING_STEPS.map((label, i) => (
            <li key={label} className={`flex items-center gap-3 text-sm ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>
              <span className="flex size-5 shrink-0 items-center justify-center">
                {i < step ? (
                  <Check className="size-4 text-teal" />
                ) : i === step ? (
                  <Loader2 className="size-4 animate-spin text-teal" />
                ) : (
                  <span className="size-1.5 rounded-full bg-border" />
                )}
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
