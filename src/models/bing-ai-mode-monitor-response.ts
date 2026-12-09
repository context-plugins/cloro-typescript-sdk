import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultBingAiModeMonitorResponseInternalSchema,
  resultBingAiModeMonitorResponseSchema,
  type ResultBingAiModeMonitorResponse,
} from "./result-bing-ai-mode-monitor-response.js";

export type BingAiModeMonitorResponse = {
  success: boolean;
  result: ResultBingAiModeMonitorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const bingAiModeMonitorResponseProperties: s.Shape<BingAiModeMonitorResponse> = {
  success: s.boolean(),
  result: resultBingAiModeMonitorResponseInternalSchema,
};

export const bingAiModeMonitorResponseInternalSchema: Schema<BingAiModeMonitorResponse> =
  s.object<BingAiModeMonitorResponse>(bingAiModeMonitorResponseProperties, {
    additionalProperties: s.json(),
  });

export const bingAiModeMonitorResponseSchema: Schema<BingAiModeMonitorResponse> = s.lazySchema(() =>
  s.object<BingAiModeMonitorResponse>(
    {
      ...bingAiModeMonitorResponseProperties,
      result: resultBingAiModeMonitorResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
