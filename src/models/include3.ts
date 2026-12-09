import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Optional flags for including additional response data */
export type Include3 = {
  /** Include raw HTML response from Google News @default false */
  html?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const include3Schema: Schema<Include3> = s.object<Include3>(
  {
    html: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
