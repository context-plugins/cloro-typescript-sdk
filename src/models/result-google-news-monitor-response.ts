import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { newsResultSchema, type NewsResult } from "./news-result.js";

export type ResultGoogleNewsMonitorResponse = {
  /** News articles from Google News */
  newsResults?: NewsResult[];
  /** Raw HTML from Google News pages (if requested) */
  html?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resultGoogleNewsMonitorResponseProperties: s.Shape<ResultGoogleNewsMonitorResponse> = {
  newsResults: s.optional(s.array(s.lazy(() => newsResultSchema))),
  html: s.optional(s.array(s.string())),
};

export const resultGoogleNewsMonitorResponseInternalSchema: Schema<ResultGoogleNewsMonitorResponse> =
  s.object<ResultGoogleNewsMonitorResponse>(resultGoogleNewsMonitorResponseProperties, {
    additionalProperties: s.json(),
  });

export const resultGoogleNewsMonitorResponseSchema: Schema<ResultGoogleNewsMonitorResponse> = s.lazySchema(
  () =>
    s.object<ResultGoogleNewsMonitorResponse>(
      {
        ...resultGoogleNewsMonitorResponseProperties,
        html: s.optional(s.array(s.string().check(s.url()))),
      },
      { additionalProperties: s.json() },
    ),
);
