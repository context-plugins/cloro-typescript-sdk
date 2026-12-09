import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncludeWithoutMarkdown = {
  /** Include raw HTML response from Google News @default false */
  html?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includeWithoutMarkdownSchema: Schema<IncludeWithoutMarkdown> = s.object<IncludeWithoutMarkdown>(
  {
    html: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
