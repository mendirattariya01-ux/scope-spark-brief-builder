import { describe, expect, it } from "vitest";
import { linesToList } from "@/lib/scope-types";
import { SAMPLE_ANALYSIS } from "@/lib/sample-data";
import { analysisSchema } from "@/lib/scope-types";

describe("brief editing", () => {
  it("turns edited lines into list items, dropping bullets, numbering and blank lines", () => {
    expect(linesToList("- First\n\n2. Second\n  • Third  \nFourth")).toEqual(["First", "Second", "Third", "Fourth"]);
  });
});

describe("demo data", () => {
  it("has the same shape as an AI analysis and questions only for unclear or missing items", () => {
    const parsed = analysisSchema.parse(SAMPLE_ANALYSIS);
    expect(parsed.questions.every((q) => q.relatesTo === "unclear" || q.relatesTo === "missing")).toBe(true);
  });
});
