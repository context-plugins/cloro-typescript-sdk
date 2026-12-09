import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductLookupKeyVariantSbtlau = {
  /** JSON-encoded product lookup data */
  data?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productLookupKeyVariantSbtlauSchema: Schema<ProductLookupKeyVariantSbtlau> =
  s.object<ProductLookupKeyVariantSbtlau>(
    {
      data: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
