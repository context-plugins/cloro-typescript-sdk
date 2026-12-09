import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockPositionSchema, type BlockPosition } from "./block-position.js";
import { oldPriceAd2Schema, type OldPriceAd2 } from "./old-price-ad2.js";
import { priceAd2Schema, type PriceAd2 } from "./price-ad2.js";
import { sitelink1InternalSchema, sitelink1Schema, type Sitelink1 } from "./sitelink1.js";
import { type3Schema, type Type3 } from "./type3.js";

export type Ad2 = {
  /** Position of the ad among the ads of the same `blockPosition` and `type` (1-indexed) */
  position: number;
  blockPosition: BlockPosition;
  type: Type3;
  /** Ad title. For a shopping card, the full product title */
  title: string;
  /**
   * URL that the ad leads to, decoded from Bing's click-tracking URL. It can be a tracking URL of
   * the advertiser
   */
  url: string;
  /** Results page of the ad. Always 1 */
  page: number;
  /** URL as the text ad displays it */
  displayedUrl?: string;
  /** Domain of the advertiser, from `displayedUrl` */
  domain?: string;
  /** Ad text of a text ad, without the "Sponsored" label */
  description?: string;
  /** Star rating (0–5) that a text ad shows */
  rating?: number;
  /** Review count as the text ad shows it, in the language of the page */
  reviews?: string;
  /** Sitelinks under a text ad */
  sitelinks?: Sitelink1[];
  price?: PriceAd2;
  oldPrice?: OldPriceAd2;
  /** Merchant or dealer on a shopping card */
  store?: string;
  /**
   * Label of a side-rail carousel, as Bing shows it. Omitted for text ads and for the shopping
   * carousel
   */
  category?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ad2Properties: s.Shape<Ad2> = {
  position: s.float64(),
  blockPosition: blockPositionSchema,
  type: type3Schema,
  title: s.string(),
  url: s.string(),
  page: s.float64(),
  displayedUrl: s.optional(s.string()),
  domain: s.optional(s.string()),
  description: s.optional(s.string()),
  rating: s.optional(s.float64()),
  reviews: s.optional(s.string()),
  sitelinks: s.optional(s.array(s.lazy(() => sitelink1InternalSchema))),
  price: s.optional(s.lazy(() => priceAd2Schema)),
  oldPrice: s.optional(s.lazy(() => oldPriceAd2Schema)),
  store: s.optional(s.string()),
  category: s.optional(s.string()),
};

export const ad2InternalSchema: Schema<Ad2> = s.object<Ad2>(ad2Properties, {
  additionalProperties: s.json(),
});

export const ad2Schema: Schema<Ad2> = s.lazySchema(() =>
  s.object<Ad2>(
    {
      ...ad2Properties,
      url: s.string().check(s.url()),
      sitelinks: s.optional(s.array(s.lazy(() => sitelink1Schema))),
    },
    { additionalProperties: s.json() },
  ),
);
