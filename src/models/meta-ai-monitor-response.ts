import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultMetaAiMonitorResponseInternalSchema,
  resultMetaAiMonitorResponseSchema,
  type ResultMetaAiMonitorResponse,
} from "./result-meta-ai-monitor-response.js";

export type MetaAiMonitorResponse = {
  success: boolean;
  result: ResultMetaAiMonitorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metaAiMonitorResponseProperties: s.Shape<MetaAiMonitorResponse> = {
  success: s.boolean(),
  result: resultMetaAiMonitorResponseInternalSchema,
};

export const metaAiMonitorResponseInternalSchema: Schema<MetaAiMonitorResponse> =
  s.object<MetaAiMonitorResponse>(metaAiMonitorResponseProperties, { additionalProperties: s.json() });

export const metaAiMonitorResponseSchema: Schema<MetaAiMonitorResponse> = s.lazySchema(() =>
  s.object<MetaAiMonitorResponse>(
    {
      ...metaAiMonitorResponseProperties,
      result: resultMetaAiMonitorResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
