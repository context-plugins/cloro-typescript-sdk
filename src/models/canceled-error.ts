import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error1Schema, type Error1 } from "./error1.js";

export type CanceledError = {
  success?: boolean;
  error?: Error1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canceledErrorSchema: Schema<CanceledError> = s.object<CanceledError>(
  {
    success: s.optional(s.boolean()),
    error: s.optional(s.lazy(() => error1Schema)),
  },
  { additionalProperties: s.json() },
);
