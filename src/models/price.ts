import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Price on a shopping card */
export type Price = {
  /** Numeric price value */
  value?: number;
  /** Currency symbol */
  currency?: string;
  /** Price text as Bing shows it */
  raw?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceSchema: Schema<Price> = s.object<Price>(
  {
    value: s.optional(s.float64()),
    currency: s.optional(s.string()),
    raw: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
