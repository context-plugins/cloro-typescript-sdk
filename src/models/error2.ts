import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { details1Schema, type Details1 } from "./details1.js";

export type Error2 = {
  /** @default "QUEUE_LIMIT_EXCEEDED" */
  code?: "QUEUE_LIMIT_EXCEEDED";
  message: string;
  details?: Details1;
  timestamp: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error2Schema: Schema<Error2> = s.object<Error2>(
  {
    code: s.defaulted(s.literal("QUEUE_LIMIT_EXCEEDED"), "QUEUE_LIMIT_EXCEEDED"),
    message: s.string(),
    details: s.optional(s.lazy(() => details1Schema)),
    timestamp: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
