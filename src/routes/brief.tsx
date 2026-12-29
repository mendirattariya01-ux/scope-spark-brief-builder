import { createFileRoute } from "@tanstack/react-router";
import { Check, Download, Pencil, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { AppShell, EmptyState } from "@/components/AppShell";
import { DemoNotice } from "@/components/SourceBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { briefFilename, buildBriefPdf, downloadBlob } from "@/lib/brief-pdf";
import { linesToList, listToLines, type ProjectBrief } from "@/lib/scope-types";
import { useScope } from "@/lib/scope-store";

const TITLE = "Project brief — ScopeCraft";
const DESCRIPTION = "An editable, structured project brief you can download as a PDF.";

export const Route = createFileRoute("/brief")({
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
  component: BriefPage,
});

type TextKey = "overview" | "timeline";
type ListKey = "objectives" | "deliverables" | "requirements" | "unresolvedQuestions";
const SECTIONS: ({ key: TextKey; label: string; kind: "text" } | { key: ListKey; label: string; kind: "list" })[] = [
  { key: "overview", label: "Project Overview", kind: "text" },
  { key: "objectives", label: "Objectives", kind: "list" },
  { key: "deliverables", label: "Deliverables", kind: "list" },
  { key: "requirements", label: "Requirements", kind: "list" },
  { key: "timeline", label: "Timeline", kind: "text" },
  { key: "unresolvedQuestions", label: "Unresolved Questions", kind: "list" },
];

type Draft = Record<TextKey | ListKey, string> & { title: string };

function toDraft(title: string, b: ProjectBrief): Draft {
  return {
    title,
    overview: b.overview,
    timeline: b.timeline,
    objectives: listToLines(b.objectives),
    deliverables: listToLines(b.deliverables),
    requirements: listToLines(b.requirements),
    unresolvedQuestions: listToLines(b.unresolvedQuestions),
  };
}

function BriefPage() {
  const { session, ready, updateBrief, resetBrief } = useScope();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const pdfLib = useRef<typeof import("jspdf") | null>(null);

  // Load the PDF tool ahead of the click so the download starts immediately.
  useEffect(() => {
    void import("jspdf").then((m) => {
      pdfLib.current = m;
    });
  }, []);

  if (!ready) return <AppShell title="Project brief">{null}</AppShell>;
  if (!session)
    return (
      <AppShell title="Project brief">
        <EmptyState />
      </AppShell>
    );

  const brief = session.brief;

  const startEdit = () => {
    setDraft(toDraft(session.title, brief));
    setEditing(true);
  };
  const save = () => {
    if (!draft) return;
    updateBrief(
      {
        overview: draft.overview.trim(),
        timeline: draft.timeline.trim(),
        objectives: linesToList(draft.objectives),
        deliverables: linesToList(draft.deliverables),
        requirements: linesToList(draft.requirements),
        unresolvedQuestions: linesToList(draft.unresolvedQuestions),
      },
      draft.title.trim() || session.title,
    );
    setEditing(false);
    toast.success("Brief saved");
  };
  const download = async () => {
    try {
      const lib = pdfLib.current ?? (await import("jspdf"));
      const blob = buildBriefPdf(lib.jsPDF, {
        title: session.title,
        brief,
        source: session.source,
        createdAt: session.createdAt,
      });
      downloadBlob(blob, briefFilename(session.title));
      toast.success("PDF downloaded");
    } catch (err) {
      console.error(err);
      toast.error("The PDF could not be created. Please try again.");
    }
  };

  return (
    <AppShell
      title="Project brief"
      description="Review the brief, edit anything that needs changing, then download it as a PDF."
      actions={
        editing ? (
          <>
            <Button variant="outline" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button variant="teal" onClick={save}>
              <Check /> Save changes
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="ghost"
              onClick={() => {
                resetBrief();
                toast.success("Brief restored to the original");
              }}
            >
              <RotateCcw /> Reset
            </Button>
            <Button variant="outline" onClick={startEdit}>
              <Pencil /> Edit brief
            </Button>
            <Button variant="teal" onClick={() => void download()}>
              <Download /> Download PDF
            </Button>
          </>
        )
      }
    >
      <div className="space-y-6">
        {session.source === "demo" ? <DemoNotice /> : null}
        <article className="overflow-hidden rounded-xl border bg-card shadow-card">
          <div className="bg-navy px-5 py-6 text-navy-foreground sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-bright">Project brief</p>
            {editing && draft ? (
              <Input
                aria-label="Project title"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="mt-2 h-11 border-navy-foreground/25 bg-navy-foreground/10 text-lg font-semibold text-navy-foreground"
              />
            ) : (
              <h2 className="mt-2 text-2xl font-bold">{session.title}</h2>
            )}
          </div>
          <div className="divide-y">
            {SECTIONS.map((s) => (
              <section key={s.key} className="px-5 py-5 sm:px-8 sm:py-6">
                <h3 className="text-base font-semibold">
                  <label htmlFor={`brief-${s.key}`}>{s.label}</label>
                </h3>
                {editing && draft ? (
                  <>
                    <Textarea
                      id={`brief-${s.key}`}
                      value={draft[s.key]}
                      onChange={(e) => setDraft({ ...draft, [s.key]: e.target.value })}
                      className="mt-3 min-h-28 text-sm leading-relaxed"
                    />
                    {s.kind === "list" ? <p className="mt-1.5 text-xs text-muted-foreground">One item per line.</p> : null}
                  </>
                ) : s.kind === "text" ? (
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">{brief[s.key] || "—"}</p>
                ) : brief[s.key].length === 0 ? (
                  <p className="mt-2 text-sm text-muted-foreground">—</p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {brief[s.key].map((item, i) => (
                      <li key={`${item}-${i}`} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-2 size-1.5 rounded-full bg-teal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </AppShell>
  );
}
