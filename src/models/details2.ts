import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Details2 = {
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const details2Schema: Schema<Details2> = s.object<Details2>(
  {
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
