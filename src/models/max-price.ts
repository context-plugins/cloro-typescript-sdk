import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** High end of a fare range ("₹728 - ₹4,331") */
export type MaxPrice = {
  /** Numeric fare */
  value: number;
  /** Currency symbol (`£`, `€`, `₹`) */
  currency: string;
  /** Fare text as shown */
  raw: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maxPriceSchema: Schema<MaxPrice> = s.object<MaxPrice>(
  {
    value: s.float64(),
    currency: s.string(),
    raw: s.string(),
  },
  { additionalProperties: s.json() },
);
