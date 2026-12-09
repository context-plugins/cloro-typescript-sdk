import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerSchema, type Offer } from "./offer.js";
import {
  ratingGroupedCitationProductWithSupportingWebsitesAsSupportingWebsiteListSchema,
  type RatingGroupedCitationProductWithSupportingWebsitesAsSupportingWebsiteList,
} from "./rating-grouped-citation-product-with-supporting-websites-as-supporting-website-list.js";

export type Product = {
  /** Product name */
  title?: string;
  /**
   * 1-indexed rank across all products in all shopping cards in the response (flat, not reset per
   * card).
   */
  position?: number;
  /** Product page URL with ChatGPT attribution */
  url?: string;
  /** Current price */
  price?: string;
  /** Product category or style tag */
  featuredTag?: string;
  /** Merchant information */
  merchant?: string;
  /** Array of product image URLs */
  imageUrls?: string[];
  /** Product rating (0-5 scale) */
  rating?: number;
  /** Number of reviews */
  numReviews?: number;
  /** Unique product identifier */
  id?: string;
  /** Array of shopping offers from different merchants */
  offers?: Offer[];
  ratingGroupedCitation?: RatingGroupedCitationProductWithSupportingWebsitesAsSupportingWebsiteList;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productSchema: Schema<Product> = s.object<Product>(
  {
    title: s.optional(s.string()),
    position: s.optional(s.int()),
    url: s.optional(s.string()),
    price: s.optional(s.string()),
    featuredTag: s.optional(s.string()),
    merchant: s.optional(s.string()),
    imageUrls: s.optional(s.array(s.string())),
    rating: s.optional(s.float64()),
    numReviews: s.optional(s.int()),
    id: s.optional(s.string()),
    offers: s.optional(s.array(s.lazy(() => offerSchema))),
    ratingGroupedCitation: s.optional(
      s.lazy(() => ratingGroupedCitationProductWithSupportingWebsitesAsSupportingWebsiteListSchema),
    ),
    _keysMap: {
      featuredTag: "featured_tag",
      imageUrls: "image_urls",
      numReviews: "num_reviews",
      ratingGroupedCitation: "rating_grouped_citation",
    },
  },
  { additionalProperties: s.json() },
);
