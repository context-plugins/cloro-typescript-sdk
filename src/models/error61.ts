import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { details11Schema, type Details11 } from "./details11.js";

export type Error61 = {
  code?: string;
  message?: string;
  details?: Details11;
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error61Schema: Schema<Error61> = s.object<Error61>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    details: s.optional(s.lazy(() => details11Schema)),
    timestamp: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
