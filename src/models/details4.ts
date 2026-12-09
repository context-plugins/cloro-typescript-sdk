import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Details4 = {
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const details4Schema: Schema<Details4> = s.object<Details4>(
  {
    limit: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
