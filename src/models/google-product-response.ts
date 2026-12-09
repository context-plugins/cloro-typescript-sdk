import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { result6InternalSchema, result6Schema, type Result6 } from "./result6.js";

export type GoogleProductResponse = {
  success: boolean;
  result: Result6;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const googleProductResponseProperties: s.Shape<GoogleProductResponse> = {
  success: s.boolean(),
  result: result6InternalSchema,
};

export const googleProductResponseInternalSchema: Schema<GoogleProductResponse> =
  s.object<GoogleProductResponse>(googleProductResponseProperties, { additionalProperties: s.json() });

export const googleProductResponseSchema: Schema<GoogleProductResponse> = s.lazySchema(() =>
  s.object<GoogleProductResponse>(
    {
      ...googleProductResponseProperties,
      result: result6Schema,
    },
    { additionalProperties: s.json() },
  ),
);
