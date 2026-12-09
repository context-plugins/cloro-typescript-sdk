import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultGeminiMonitorResponseInternalSchema,
  resultGeminiMonitorResponseSchema,
  type ResultGeminiMonitorResponse,
} from "./result-gemini-monitor-response.js";

export type GeminiMonitorResponse = {
  success: boolean;
  result: ResultGeminiMonitorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const geminiMonitorResponseProperties: s.Shape<GeminiMonitorResponse> = {
  success: s.boolean(),
  result: resultGeminiMonitorResponseInternalSchema,
};

export const geminiMonitorResponseInternalSchema: Schema<GeminiMonitorResponse> =
  s.object<GeminiMonitorResponse>(geminiMonitorResponseProperties, { additionalProperties: s.json() });

export const geminiMonitorResponseSchema: Schema<GeminiMonitorResponse> = s.lazySchema(() =>
  s.object<GeminiMonitorResponse>(
    {
      ...geminiMonitorResponseProperties,
      result: resultGeminiMonitorResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
