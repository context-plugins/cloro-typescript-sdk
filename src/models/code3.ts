import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Error code identifying the failure reason. */
export const Code3 = {
  ValidationError: "VALIDATION_ERROR",
  ResourceAlreadyExists: "RESOURCE_ALREADY_EXISTS",
  InsufficientCredits: "INSUFFICIENT_CREDITS",
  ModelUnavailable: "MODEL_UNAVAILABLE",
} as const;
export type Code3 = (typeof Code3)[keyof typeof Code3] | (string & {});

export const code3Schema: EnumSchema<Code3> = s.enumOf<Code3>(Code3);
