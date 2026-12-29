import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Copy } from "lucide-react";
import { toast } from "sonner";
import { AppShell, EmptyState } from "@/components/AppShell";
import { DemoNotice } from "@/components/SourceBadge";
import { Button } from "@/components/ui/button";
import type { ClientQuestion } from "@/lib/scope-types";
import { useScope } from "@/lib/scope-store";

const TITLE = "Client questions — ScopeCraft";
const DESCRIPTION = "Ready-to-send questions that close the unclear and missing parts of a project request.";

export const Route = createFileRoute("/questions")({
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
  component: QuestionsPage,
});

async function copy(text: string, message: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(message);
  } catch {
    toast.error("Copying isn't available in this browser.");
  }
}

function QuestionsPage() {
  const { session, ready } = useScope();
  if (!ready) return <AppShell title="Client questions">{null}</AppShell>;
  if (!session)
    return (
      <AppShell title="Client questions">
        <EmptyState />
      </AppShell>
    );
  const questions = session.analysis.questions;
  const unclear = questions.filter((q) => q.relatesTo === "unclear");
  const missing = questions.filter((q) => q.relatesTo === "missing");
  const allText = questions.map((q, i) => `${i + 1}. ${q.question}`).join("\n");

  return (
    <AppShell
      title="Client questions"
      description="Send these to the client to settle everything that is unclear or missing before work begins."
      actions={
        <>
          <Button variant="outline" disabled={questions.length === 0} onClick={() => void copy(allText, "All questions copied")}>
            <Copy /> Copy all
          </Button>
          <Button asChild variant="teal">
            <Link to="/brief">
              Project brief <ArrowRight />
            </Link>
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        {session.source === "demo" ? <DemoNotice /> : null}
        {questions.length === 0 ? (
          <p className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">
            No questions needed — nothing in the request was unclear or missing.
          </p>
        ) : null}
        <Group title="To clarify" hint="Based on unclear requirements" items={unclear} tone="bg-unclear-soft text-unclear" />
        <Group title="To find out" hint="Based on missing information" items={missing} tone="bg-missing-soft text-missing" />
      </div>
    </AppShell>
  );
}

function Group({ title, hint, items, tone }: { title: string; hint: string; items: ClientQuestion[]; tone: string }) {
  if (items.length === 0) return null;
  return (
    <section className="rounded-xl border bg-card shadow-card">
      <div className="border-b px-5 py-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{hint}</p>
      </div>
      <ol className="divide-y">
        {items.map((q, i) => (
          <li key={`${q.question}-${i}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 px-5 py-4">
            <div className="min-w-0">
              <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{q.topic}</span>
              <p className="mt-2 text-sm leading-relaxed sm:text-base">{q.question}</p>
            </div>
            <Button variant="ghost" size="icon" aria-label="Copy question" onClick={() => void copy(q.question, "Question copied")}>
              <Copy />
            </Button>
          </li>
        ))}
      </ol>
    </section>
  );
}
