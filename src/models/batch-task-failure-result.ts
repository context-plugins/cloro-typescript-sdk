import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error5Schema, type Error5 } from "./error5.js";

export type BatchTaskFailureResult = {
  /** Indicates this task failed. @default false */
  success?: false;
  /** The zero-based position of this task in the original request array. */
  index: number;
  error: Error5;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchTaskFailureResultSchema: Schema<BatchTaskFailureResult> = s.object<BatchTaskFailureResult>(
  {
    success: s.defaulted(s.literal(false), false),
    index: s.int(),
    error: error5Schema,
  },
  { additionalProperties: s.json() },
);
