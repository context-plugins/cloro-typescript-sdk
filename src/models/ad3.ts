import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockPosition1Schema, type BlockPosition1 } from "./block-position1.js";
import { oldPriceVariantZdfijaSchema, type OldPriceVariantZdfija } from "./old-price-variant-zdfija.js";
import { priceVariantGrxbxySchema, type PriceVariantGrxbxy } from "./price-variant-grxbxy.js";
import { sitelinks1InternalSchema, sitelinks1Schema, type Sitelinks1 } from "./sitelinks1.js";
import { type5Schema, type Type5 } from "./type5.js";

export type Ad3 = {
  /** Position within the ad block (1-indexed) */
  position?: number;
  blockPosition?: BlockPosition1;
  type?: Type5;
  /** Ad title */
  title?: string;
  /**
   * Destination URL of the ad. For `type: SHOPPING_CARD` items this is a Google `aclk?`-redirected
   * URL.
   */
  url?: string;
  /** Page number where the ad was found */
  page?: number;
  /** Formatted URL as displayed in the ad */
  displayedUrl?: string;
  /** Domain name of the advertiser */
  domain?: string;
  /**
   * Ad description text. For `type: RESULT` items this is classic ad copy. For `type:
   * SHOPPING_CARD` items it carries category-specific subtitle fragments joined with `·` (e.g.
   * vehicle condition + city: `Used - 94k miles · Greeley`).
   */
  description?: string;
  /**
   * Carousel header label for shopping-card ads. Examples observed today include `Sponsored
   * products`, `Sponsored vehicles`, and `Sponsored hotels`. Omitted for `type: RESULT` text ads.
   */
  category?: string;
  price?: PriceVariantGrxbxy;
  oldPrice?: OldPriceVariantZdfija;
  /**
   * Merchant/dealer name attached to a `type: SHOPPING_CARD` ad. For a hotel card inside a text ad,
   * this is the advertiser of that text ad (e.g. `Booking.com`).
   */
  store?: string;
  /** Average star rating (0–5) on hotel and travel `type: SHOPPING_CARD` ads. */
  rating?: number;
  /**
   * Review count as displayed by Google (e.g. "3.3k"). Free-form string — not normalized to a
   * number.
   */
  reviews?: string;
  /**
   * Hero image URL served by Google's `encrypted-tbn` CDN for `type: SHOPPING_CARD` ads. Omitted
   * when the lazy-image chain cannot resolve a non-placeholder source.
   */
  imageUrl?: string;
  /** Sitelinks displayed under the ad */
  sitelinks?: Sitelinks1[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ad3Properties: s.Shape<Ad3> = {
  position: s.optional(s.float64()),
  blockPosition: s.optional(s.lazy(() => blockPosition1Schema)),
  type: s.optional(s.lazy(() => type5Schema)),
  title: s.optional(s.string()),
  url: s.optional(s.string()),
  page: s.optional(s.float64()),
  displayedUrl: s.optional(s.string()),
  domain: s.optional(s.string()),
  description: s.optional(s.string()),
  category: s.optional(s.string()),
  price: s.optional(s.lazy(() => priceVariantGrxbxySchema)),
  oldPrice: s.optional(s.lazy(() => oldPriceVariantZdfijaSchema)),
  store: s.optional(s.string()),
  rating: s.optional(s.float64()),
  reviews: s.optional(s.string()),
  imageUrl: s.optional(s.string()),
  sitelinks: s.optional(s.array(s.lazy(() => sitelinks1InternalSchema))),
};

export const ad3InternalSchema: Schema<Ad3> = s.object<Ad3>(ad3Properties, {
  additionalProperties: s.json(),
});

export const ad3Schema: Schema<Ad3> = s.lazySchema(() =>
  s.object<Ad3>(
    {
      ...ad3Properties,
      url: s.optional(s.string().check(s.url())),
      imageUrl: s.optional(s.string().check(s.url())),
      sitelinks: s.optional(s.array(s.lazy(() => sitelinks1Schema))),
    },
    { additionalProperties: s.json() },
  ),
);
