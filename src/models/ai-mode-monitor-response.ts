import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultAiModeMonitorResponseInternalSchema,
  resultAiModeMonitorResponseSchema,
  type ResultAiModeMonitorResponse,
} from "./result-ai-mode-monitor-response.js";

export type AiModeMonitorResponse = {
  success: boolean;
  result: ResultAiModeMonitorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const aiModeMonitorResponseProperties: s.Shape<AiModeMonitorResponse> = {
  success: s.boolean(),
  result: resultAiModeMonitorResponseInternalSchema,
};

export const aiModeMonitorResponseInternalSchema: Schema<AiModeMonitorResponse> =
  s.object<AiModeMonitorResponse>(aiModeMonitorResponseProperties, { additionalProperties: s.json() });

export const aiModeMonitorResponseSchema: Schema<AiModeMonitorResponse> = s.lazySchema(() =>
  s.object<AiModeMonitorResponse>(
    {
      ...aiModeMonitorResponseProperties,
      result: resultAiModeMonitorResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
