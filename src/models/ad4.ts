import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oldPriceVariantZdfijaSchema, type OldPriceVariantZdfija } from "./old-price-variant-zdfija.js";
import { priceVariantGrxbxySchema, type PriceVariantGrxbxy } from "./price-variant-grxbxy.js";
import { type6Schema, type Type6 } from "./type6.js";

export type Ad4 = {
  /** Position of the ad (1-indexed) */
  position: number;
  /** Ad title */
  title: string;
  /** Ad destination URL */
  url: string;
  type: Type6;
  /** Domain name of the advertiser (present when `type` is `TEXT`) */
  domain?: string;
  /** Ad description text (present when `type` is `TEXT`) */
  description?: string;
  price?: PriceVariantGrxbxy;
  oldPrice?: OldPriceVariantZdfija;
  /** Retailer name (present when `type` is `SHOPPING`) */
  store?: string;
  /** Ad image URL (product photo for shopping ads, hero image for text ads) */
  image?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ad4Schema: Schema<Ad4> = s.object<Ad4>(
  {
    position: s.float64(),
    title: s.string(),
    url: s.string(),
    type: type6Schema,
    domain: s.optional(s.string()),
    description: s.optional(s.string()),
    price: s.optional(s.lazy(() => priceVariantGrxbxySchema)),
    oldPrice: s.optional(s.lazy(() => oldPriceVariantZdfijaSchema)),
    store: s.optional(s.string()),
    image: s.optional(s.string()),
    _keysMap: {
      oldPrice: "old_price",
    },
  },
  { additionalProperties: s.json() },
);
