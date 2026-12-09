import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { details4Schema, type Details4 } from "./details4.js";

export type Error51 = {
  code?: string;
  message?: string;
  details?: Details4;
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error51Schema: Schema<Error51> = s.object<Error51>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    details: s.optional(s.lazy(() => details4Schema)),
    timestamp: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
