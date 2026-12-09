import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultGoogleNewsMonitorResponseInternalSchema,
  resultGoogleNewsMonitorResponseSchema,
  type ResultGoogleNewsMonitorResponse,
} from "./result-google-news-monitor-response.js";

export type GoogleNewsMonitorResponse = {
  success: boolean;
  result: ResultGoogleNewsMonitorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const googleNewsMonitorResponseProperties: s.Shape<GoogleNewsMonitorResponse> = {
  success: s.boolean(),
  result: resultGoogleNewsMonitorResponseInternalSchema,
};

export const googleNewsMonitorResponseInternalSchema: Schema<GoogleNewsMonitorResponse> =
  s.object<GoogleNewsMonitorResponse>(googleNewsMonitorResponseProperties, {
    additionalProperties: s.json(),
  });

export const googleNewsMonitorResponseSchema: Schema<GoogleNewsMonitorResponse> = s.lazySchema(() =>
  s.object<GoogleNewsMonitorResponse>(
    {
      ...googleNewsMonitorResponseProperties,
      result: resultGoogleNewsMonitorResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
