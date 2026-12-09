import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultBingMonitorResponseInternalSchema,
  resultBingMonitorResponseSchema,
  type ResultBingMonitorResponse,
} from "./result-bing-monitor-response.js";

export type BingMonitorResponse = {
  success: boolean;
  result: ResultBingMonitorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const bingMonitorResponseProperties: s.Shape<BingMonitorResponse> = {
  success: s.boolean(),
  result: resultBingMonitorResponseInternalSchema,
};

export const bingMonitorResponseInternalSchema: Schema<BingMonitorResponse> = s.object<BingMonitorResponse>(
  bingMonitorResponseProperties,
  { additionalProperties: s.json() },
);

export const bingMonitorResponseSchema: Schema<BingMonitorResponse> = s.lazySchema(() =>
  s.object<BingMonitorResponse>(
    {
      ...bingMonitorResponseProperties,
      result: resultBingMonitorResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
