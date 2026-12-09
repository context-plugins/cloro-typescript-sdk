import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Price before the discount on a shopping card. Same shape as `price` */
export type OldPrice = {
  /** Numeric price value */
  value?: number;
  /** Currency symbol */
  currency?: string;
  /** Price text as Bing shows it */
  raw?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oldPriceSchema: Schema<OldPrice> = s.object<OldPrice>(
  {
    value: s.optional(s.float64()),
    currency: s.optional(s.string()),
    raw: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
