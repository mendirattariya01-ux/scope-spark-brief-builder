import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { GatewayError, PaymentRequiredError, RateLimitError } from "@lovable.dev/ai-gateway";
import { getProvider } from "./analysis-provider.server";
import { MAX_REQUEST_LENGTH, MIN_REQUEST_LENGTH, type ScopeAnalysis } from "./scope-types";

type AnalyseResult = { ok: true; analysis: ScopeAnalysis } | { ok: false; error: string };

export const analyseRequest = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({ text: z.string().trim().min(MIN_REQUEST_LENGTH).max(MAX_REQUEST_LENGTH) }).parse(d),
  )
  .handler(async ({ data }): Promise<AnalyseResult> => {
    try {
      const analysis = await getProvider().analyse(data.text);
      return { ok: true, analysis };
    } catch (err) {
      if (err instanceof GatewayError) {
        console.error("AI analysis failed", err.code, err.httpStatus, err.ids);
        if (err.remote?.code === "content_filter")
          return { ok: false, error: "This request could not be analysed. Please rephrase it and try again." };
        if (err instanceof PaymentRequiredError)
          return { ok: false, error: "AI credits have run out. Add credits to keep analysing requests." };
        if (err instanceof RateLimitError)
          return { ok: false, error: "The AI is busy right now. Please try again in a moment." };
      } else {
        console.error("AI analysis failed", err);
      }
      return { ok: false, error: "The analysis could not be completed. Please try again." };
    }
  });
