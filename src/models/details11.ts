import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Details11 = {
  service?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const details11Schema: Schema<Details11> = s.object<Details11>(
  {
    service: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
