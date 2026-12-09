import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { details2Schema, type Details2 } from "./details2.js";

export type Error6 = {
  code?: string;
  message?: string;
  details?: Details2;
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error6Schema: Schema<Error6> = s.object<Error6>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    details: s.optional(s.lazy(() => details2Schema)),
    timestamp: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
