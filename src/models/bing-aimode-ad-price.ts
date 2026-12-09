import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A price as shown on the page */
export type BingAimodeAdPrice = {
  /** The price as a number. Omitted when it does not parse. */
  value?: number;
  /** The currency as shown. Omitted when the price shows none. */
  currency?: string;
  /** The price as shown */
  raw?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bingAimodeAdPriceSchema: Schema<BingAimodeAdPrice> = s.object<BingAimodeAdPrice>(
  {
    value: s.optional(s.float64()),
    currency: s.optional(s.string()),
    raw: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
