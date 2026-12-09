import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { details3Schema, type Details3 } from "./details3.js";

export type Error7 = {
  code?: string;
  message?: string;
  /** One entry per invalid field. Sent on request-body validation errors. */
  details?: Details3[];
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error7Schema: Schema<Error7> = s.object<Error7>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    details: s.optional(s.array(s.lazy(() => details3Schema))),
    timestamp: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
