import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error2Schema, type Error2 } from "./error2.js";

export type QueueLimitError = {
  success: boolean;
  error: Error2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queueLimitErrorSchema: Schema<QueueLimitError> = s.object<QueueLimitError>(
  {
    success: s.boolean(),
    error: error2Schema,
  },
  { additionalProperties: s.json() },
);
