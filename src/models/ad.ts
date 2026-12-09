import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oldPriceAdSchema, type OldPriceAd } from "./old-price-ad.js";
import { priceAdSchema, type PriceAd } from "./price-ad.js";
import { sitelinkSchema, type Sitelink } from "./sitelink.js";
import { typeSchema, type Type } from "./type.js";

export type Ad = {
  /** 1-based position of the ad in its block: the product carousel or the text ads */
  position: number;
  type: Type;
  /** Product name or ad headline */
  title: string;
  /**
   * The page that the ad opens, taken from Bing's ad link without opening it. It can be the
   * advertiser's tracking link.
   */
  url: string;
  /** Shop or advertiser name */
  store?: string;
  /** Header of the product carousel, in the page language. `SHOPPING_CARD` only. */
  category?: string;
  /** URL as shown in the text ad. `RESULT` only. */
  displayedUrl?: string;
  /** Host of `url`, without `www.`. `RESULT` only. */
  domain?: string;
  /** Ad text. `RESULT` only. */
  description?: string;
  /** Product image, or the image of a text ad that has one */
  imageUrl?: string;
  price?: PriceAd;
  oldPrice?: OldPriceAd;
  /** Badge on the product image */
  promoLabel?: string;
  /** Star rating out of 5 */
  rating?: number;
  /** Number of reviews as shown */
  reviews?: string;
  /** Other lines of the ad as shown, in the page language */
  extensions?: string[];
  /** Links under the text ad. `RESULT` only. */
  sitelinks?: Sitelink[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adSchema: Schema<Ad> = s.object<Ad>(
  {
    position: s.int(),
    type: typeSchema,
    title: s.string(),
    url: s.string(),
    store: s.optional(s.string()),
    category: s.optional(s.string()),
    displayedUrl: s.optional(s.string()),
    domain: s.optional(s.string()),
    description: s.optional(s.string()),
    imageUrl: s.optional(s.string()),
    price: s.optional(s.lazy(() => priceAdSchema)),
    oldPrice: s.optional(s.lazy(() => oldPriceAdSchema)),
    promoLabel: s.optional(s.string()),
    rating: s.optional(s.float64()),
    reviews: s.optional(s.string()),
    extensions: s.optional(s.array(s.string())),
    sitelinks: s.optional(s.array(s.lazy(() => sitelinkSchema))),
  },
  { additionalProperties: s.json() },
);
