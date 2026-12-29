import { z } from "zod";

export const requirementSchema = z.object({
  title: z.string(),
  detail: z.string(),
});

export const questionSchema = z.object({
  question: z.string(),
  relatesTo: z.enum(["unclear", "missing"]),
  topic: z.string(),
});

export const briefSchema = z.object({
  overview: z.string(),
  objectives: z.array(z.string()),
  deliverables: z.array(z.string()),
  requirements: z.array(z.string()),
  timeline: z.string(),
  unresolvedQuestions: z.array(z.string()),
});

export const analysisSchema = z.object({
  projectTitle: z.string(),
  summary: z.string(),
  confirmed: z.array(requirementSchema),
  unclear: z.array(requirementSchema),
  missing: z.array(requirementSchema),
  questions: z.array(questionSchema),
  brief: briefSchema,
});

export type Requirement = z.infer<typeof requirementSchema>;
export type ClientQuestion = z.infer<typeof questionSchema>;
export type ProjectBrief = z.infer<typeof briefSchema>;
export type ScopeAnalysis = z.infer<typeof analysisSchema>;

/** Where an analysis came from. Demo data is never presented as AI output. */
export type AnalysisSource = "ai" | "demo";

export const MIN_REQUEST_LENGTH = 30;
export const MAX_REQUEST_LENGTH = 8000;

/** One list item per non-empty line; leading bullets and numbering are dropped. */
export function linesToList(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, "").trim())
    .filter((line) => line.length > 0);
}

export function listToLines(items: string[]): string {
  return items.join("\n");
}
