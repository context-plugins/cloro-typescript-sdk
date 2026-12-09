import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { code3Schema, type Code3 } from "./code3.js";

export type Error5 = {
  code: Code3;
  /** Human-readable error message. */
  message: string;
  /** Additional context about the error, such as field-level validation failures. */
  details?: Record<string, unknown>;
  /** Timestamp when the error occurred. */
  timestamp: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error5Schema: Schema<Error5> = s.object<Error5>(
  {
    code: code3Schema,
    message: s.string(),
    details: s.optional(s.record(s.string(), s.unknown())),
    timestamp: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
