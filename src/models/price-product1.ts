import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PriceProduct1 = {
  /** Numeric price. Omitted when the number does not parse. */
  value?: number;
  /** Currency symbol or code (e.g. `€`, `Kč`, `RON`) */
  currency: string;
  /**
   * Price as shown. A phone on a monthly plan shows the monthly amount (e.g. "54,99 €/Monat x 24").
   */
  raw: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceProduct1Schema: Schema<PriceProduct1> = s.object<PriceProduct1>(
  {
    value: s.optional(s.float64()),
    currency: s.string(),
    raw: s.string(),
  },
  { additionalProperties: s.json() },
);
