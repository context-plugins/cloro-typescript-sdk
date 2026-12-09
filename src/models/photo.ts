import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Photo = {
  /** Image URL */
  url: string;
  /** Page the photo comes from */
  sourceUrl?: string;
  /** Title of the source page */
  title?: string;
  /** Description of the photo */
  caption?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const photoSchema: Schema<Photo> = s.object<Photo>(
  {
    url: s.string(),
    sourceUrl: s.optional(s.string()),
    title: s.optional(s.string()),
    caption: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
