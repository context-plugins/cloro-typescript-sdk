import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PriceAd2 = {
  /** Numeric price value */
  value?: number;
  /** Currency symbol */
  currency?: string;
  /** Price text as Bing shows it */
  raw?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceAd2Schema: Schema<PriceAd2> = s.object<PriceAd2>(
  {
    value: s.optional(s.float64()),
    currency: s.optional(s.string()),
    raw: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
