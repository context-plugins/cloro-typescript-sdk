import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultGoogleMonitorResponseInternalSchema,
  resultGoogleMonitorResponseSchema,
  type ResultGoogleMonitorResponse,
} from "./result-google-monitor-response.js";

export type GoogleMonitorResponse = {
  success: boolean;
  result: ResultGoogleMonitorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const googleMonitorResponseProperties: s.Shape<GoogleMonitorResponse> = {
  success: s.boolean(),
  result: resultGoogleMonitorResponseInternalSchema,
};

export const googleMonitorResponseInternalSchema: Schema<GoogleMonitorResponse> =
  s.object<GoogleMonitorResponse>(googleMonitorResponseProperties, { additionalProperties: s.json() });

export const googleMonitorResponseSchema: Schema<GoogleMonitorResponse> = s.lazySchema(() =>
  s.object<GoogleMonitorResponse>(
    {
      ...googleMonitorResponseProperties,
      result: resultGoogleMonitorResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
