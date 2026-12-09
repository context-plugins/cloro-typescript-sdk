import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Section = {
  title: string;
  markdown: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sectionSchema: Schema<Section> = s.object<Section>(
  {
    title: s.string(),
    markdown: s.string(),
  },
  { additionalProperties: s.json() },
);
