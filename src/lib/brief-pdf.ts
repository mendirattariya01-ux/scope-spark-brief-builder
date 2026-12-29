import type { jsPDF as JsPDF } from "jspdf";
import type { AnalysisSource, ProjectBrief } from "./scope-types";

type JsPDFCtor = typeof JsPDF;

const NAVY: [number, number, number] = [20, 37, 74];
const TEAL: [number, number, number] = [26, 140, 133];
const TEXT: [number, number, number] = [40, 48, 66];
const MUTED: [number, number, number] = [105, 115, 135];

export function buildBriefPdf(
  JsPDFClass: JsPDFCtor,
  input: { title: string; brief: ProjectBrief; source: AnalysisSource; createdAt: string },
): Blob {
  const doc = new JsPDFClass({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 48;
  const width = pageW - margin * 2;
  let y = 0;

  const ensure = (space: number) => {
    if (y + space > pageH - 56) {
      doc.addPage();
      y = margin;
    }
  };

  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageW, 112, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold").setFontSize(10);
  doc.text("SCOPECRAFT  ·  PROJECT BRIEF", margin, 40);
  doc.setFontSize(20);
  const titleLines = doc.splitTextToSize(input.title || "Project Brief", width) as string[];
  doc.text(titleLines.slice(0, 2), margin, 68);
  y = 140;

  doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(...MUTED);
  const date = new Date(input.createdAt).toLocaleDateString(undefined, { dateStyle: "long" });
  const label = input.source === "demo" ? "Demo data — sample content, not an AI analysis" : "Based on AI analysis";
  doc.text(`${date}  ·  ${label}`, margin, y);
  y += 26;

  const heading = (text: string) => {
    ensure(48);
    doc.setFillColor(...TEAL);
    doc.rect(margin, y - 9, 3, 12, "F");
    doc.setFont("helvetica", "bold").setFontSize(12).setTextColor(...NAVY);
    doc.text(text, margin + 10, y);
    y += 18;
  };
  const paragraph = (text: string) => {
    doc.setFont("helvetica", "normal").setFontSize(10.5).setTextColor(...TEXT);
    const lines = doc.splitTextToSize(text || "—", width) as string[];
    for (const line of lines) {
      ensure(15);
      doc.text(line, margin, y);
      y += 15;
    }
    y += 12;
  };
  const list = (items: string[]) => {
    doc.setFont("helvetica", "normal").setFontSize(10.5).setTextColor(...TEXT);
    if (items.length === 0) return paragraph("—");
    for (const item of items) {
      const lines = doc.splitTextToSize(item, width - 14) as string[];
      lines.forEach((line, i) => {
        ensure(15);
        if (i === 0) {
          doc.setFillColor(...TEAL);
          doc.circle(margin + 3, y - 3.5, 1.8, "F");
        }
        doc.text(line, margin + 14, y);
        y += 15;
      });
      y += 3;
    }
    y += 9;
  };

  const b = input.brief;
  heading("Project Overview");
  paragraph(b.overview);
  heading("Objectives");
  list(b.objectives);
  heading("Deliverables");
  list(b.deliverables);
  heading("Requirements");
  list(b.requirements);
  heading("Timeline");
  paragraph(b.timeline);
  heading("Unresolved Questions");
  list(b.unresolvedQuestions);

  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont("helvetica", "normal").setFontSize(8).setTextColor(...MUTED);
    doc.text("Generated with ScopeCraft", margin, pageH - 28);
    doc.text(`Page ${p} of ${pages}`, pageW - margin, pageH - 28, { align: "right" });
  }
  return doc.output("blob");
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export function briefFilename(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${slug || "project"}-brief.pdf`;
}
