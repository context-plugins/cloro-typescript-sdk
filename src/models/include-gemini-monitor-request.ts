import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncludeGeminiMonitorRequest = {
  /** Include markdown-formatted response in the result @default false */
  markdown?: boolean;
  /** Include HTML-formatted response in the result @default false */
  html?: boolean;
  /** Include raw streaming response events @default false */
  rawResponse?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includeGeminiMonitorRequestSchema: Schema<IncludeGeminiMonitorRequest> =
  s.object<IncludeGeminiMonitorRequest>(
    {
      markdown: s.defaulted(s.boolean(), false),
      html: s.defaulted(s.boolean(), false),
      rawResponse: s.defaulted(s.boolean(), false),
    },
    { additionalProperties: s.json() },
  );
