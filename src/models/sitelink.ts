import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Sitelink = {
  /** The page that the link opens */
  url: string;
  /** Link text */
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sitelinkSchema: Schema<Sitelink> = s.object<Sitelink>(
  {
    url: s.string(),
    title: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
