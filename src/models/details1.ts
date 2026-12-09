import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Details1 = {
  /** Maximum number of `QUEUED` tasks your organization can hold. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const details1Schema: Schema<Details1> = s.object<Details1>(
  {
    limit: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
