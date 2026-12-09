import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Background = {
  type?: string;
  primary?: string;
  secondary?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const backgroundSchema: Schema<Background> = s.object<Background>(
  {
    type: s.optional(s.string()),
    primary: s.optional(s.string()),
    secondary: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
