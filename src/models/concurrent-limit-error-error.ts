import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error51Schema, type Error51 } from "./error51.js";

export type ConcurrentLimitErrorError = {
  success?: boolean;
  error?: Error51;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const concurrentLimitErrorErrorSchema: Schema<ConcurrentLimitErrorError> =
  s.object<ConcurrentLimitErrorError>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.lazy(() => error51Schema)),
    },
    { additionalProperties: s.json() },
  );
