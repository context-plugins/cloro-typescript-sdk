import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PriceWithFeesTicket = {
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

export const priceWithFeesTicketSchema: Schema<PriceWithFeesTicket> = s.object<PriceWithFeesTicket>(
  {
    value: s.optional(s.float64()),
    currency: s.optional(s.string()),
    raw: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
