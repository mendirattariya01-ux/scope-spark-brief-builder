/**
 * AI provider layer for ScopeCraft.
 *
 * Everything the app needs from an AI model goes through `ScopeAnalysisProvider`.
 * To connect a different model later (for example a Gemini API key of your own),
 * add another provider object that implements `analyse` and return it from
 * `getProvider()`; no page or server function needs to change.
 */
import { streamResponse } from "@lovable.dev/ai-gateway";
import { analysisSchema, type ScopeAnalysis } from "./scope-types";

export interface ScopeAnalysisProvider {
  name: string;
  analyse(requestText: string): Promise<ScopeAnalysis>;
}

const INSTRUCTIONS = `You are ScopeCraft, a senior project manager who turns vague client requests into clear project scopes.

Read the client's request and return:
- projectTitle: a short, specific title for the project.
- summary: one sentence describing what the client wants.
- confirmed: requirements the client stated explicitly. Never infer or add anything here.
- unclear: things the client mentioned vaguely or ambiguously that need clarification. Explain what is ambiguous.
- missing: important information a team would need to scope the work that the client did not provide at all (for example budget, deadline, audience, content, integrations, approvals), where relevant to this project.
- questions: practical questions to send the client, one for each unclear and missing item, written politely and specifically. relatesTo says which list it comes from; topic is a 1-3 word label.
- brief: a structured project brief. overview is a short paragraph. objectives, deliverables and requirements are concise bullet items based only on what is known; mark assumptions as "(to be confirmed)". timeline states what is known and what is not; never invent dates. unresolvedQuestions lists the key open points.

Each item has a short title and a one-sentence detail. Aim for 3-8 items per list. Write in the same language as the client's request. Never invent facts the client did not give.`;

const item = {
  type: "object",
  properties: { title: { type: "string" }, detail: { type: "string" } },
  required: ["title", "detail"],
  additionalProperties: false,
} as const;
const stringList = { type: "array", items: { type: "string" } } as const;

const JSON_SCHEMA = {
  type: "object",
  properties: {
    projectTitle: { type: "string" },
    summary: { type: "string" },
    confirmed: { type: "array", items: item },
    unclear: { type: "array", items: item },
    missing: { type: "array", items: item },
    questions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          question: { type: "string" },
          relatesTo: { type: "string", enum: ["unclear", "missing"] },
          topic: { type: "string" },
        },
        required: ["question", "relatesTo", "topic"],
        additionalProperties: false,
      },
    },
    brief: {
      type: "object",
      properties: {
        overview: { type: "string" },
        objectives: stringList,
        deliverables: stringList,
        requirements: stringList,
        timeline: { type: "string" },
        unresolvedQuestions: stringList,
      },
      required: ["overview", "objectives", "deliverables", "requirements", "timeline", "unresolvedQuestions"],
      additionalProperties: false,
    },
  },
  required: ["projectTitle", "summary", "confirmed", "unclear", "missing", "questions", "brief"],
  additionalProperties: false,
} as const;

const lovableAiProvider: ScopeAnalysisProvider = {
  name: "lovable-ai",
  async analyse(requestText) {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions: INSTRUCTIONS,
      input: [{ role: "user", content: `Client request:\n\n${requestText}` }],
      text: {
        format: { type: "json_schema", name: "scope_analysis", schema: JSON_SCHEMA, strict: true },
      },
    });

    let text = "";
    let completed = false;
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") text += event.delta;
      else if (event.type === "response.completed") completed = true;
    }
    if (!completed) throw new Error("The analysis did not finish.");
    return analysisSchema.parse(JSON.parse(text));
  },
};

export function getProvider(): ScopeAnalysisProvider {
  return lovableAiProvider;
}
