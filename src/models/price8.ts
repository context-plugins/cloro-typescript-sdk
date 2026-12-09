import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The seller's lowest price, when Google shows it */
export type Price8 = {
  /** Numeric price */
  value?: number;
  /** Currency symbol (e.g. `$`, `£`, `€`, `R$`) */
  currency?: string;
  /**
   * Price text as shown. A free event's price has only `raw`, the word Google shows (e.g. "Grátis")
   */
  raw?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const price8Schema: Schema<Price8> = s.object<Price8>(
  {
    value: s.optional(s.float64()),
    currency: s.optional(s.string()),
    raw: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
