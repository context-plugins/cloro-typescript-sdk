import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PriceDetailsOffer = {
  /** Base product price */
  base?: string;
  /** Total price including any additional costs */
  total?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceDetailsOfferSchema: Schema<PriceDetailsOffer> = s.object<PriceDetailsOffer>(
  {
    base: s.optional(s.string()),
    total: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
