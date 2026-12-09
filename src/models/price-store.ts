import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PriceStore = {
  /** Parsed numeric price. On installment offers, the monthly payment. */
  value: number;
  /** ISO 4217 code, or the displayed token when it maps to none */
  currency: string;
  /** Visible price text verbatim */
  raw?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceStoreSchema: Schema<PriceStore> = s.object<PriceStore>(
  {
    value: s.float64(),
    currency: s.string(),
    raw: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
