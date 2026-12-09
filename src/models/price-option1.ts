import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PriceOption1 = {
  /** Numeric price. Omitted when the number does not parse. */
  value?: number;
  /** Currency as shown (`$`, `€`, `MXN`). Omitted when the text has no currency. */
  currency?: string;
  /** Price text as shown */
  raw: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceOption1Schema: Schema<PriceOption1> = s.object<PriceOption1>(
  {
    value: s.optional(s.float64()),
    currency: s.optional(s.string()),
    raw: s.string(),
  },
  { additionalProperties: s.json() },
);
