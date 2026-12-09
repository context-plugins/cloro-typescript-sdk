import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analyticsMetaVariantSvgbpxSchema,
  type AnalyticsMetaVariantSvgbpx,
} from "./analytics-meta-variant-svgbpx.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { ctaLinkSchema, type CtaLink } from "./cta-link.js";
import { kindSchema, type Kind } from "./kind.js";
import {
  productDetailsVariantOhrifpSchema,
  type ProductDetailsVariantOhrifp,
} from "./product-details-variant-ohrifp.js";
import {
  productLookupDataVariantMacssySchema,
  type ProductLookupDataVariantMacssy,
} from "./product-lookup-data-variant-macssy.js";
import {
  productLookupKeyVariantSbtlauSchema,
  type ProductLookupKeyVariantSbtlau,
} from "./product-lookup-key-variant-sbtlau.js";
import {
  ratingGroupedCitationVariantZrdppfSchema,
  type RatingGroupedCitationVariantZrdppf,
} from "./rating-grouped-citation-variant-zrdppf.js";
import { shoppingOfferSchema, type ShoppingOffer } from "./shopping-offer.js";
import {
  showcaseMetadataVariantHlobdbSchema,
  type ShowcaseMetadataVariantHlobdb,
} from "./showcase-metadata-variant-hlobdb.js";

/** Individual product information */
export type ShoppingProduct = {
  /** Product name */
  title?: string;
  /**
   * 1-indexed rank across all products in all shopping cards in the response (flat, not reset per
   * card).
   */
  position?: number;
  /** Product page URL */
  url?: string;
  /** Product description */
  description?: string;
  /** gpt-6 product card with no listing: the line under the card title */
  subtitle?: string;
  /** gpt-6 product card: the "Label: value" lines of the card, such as "Best for: ..." */
  attributes?: Attribute[];
  /**
   * gpt-6 product card: the `citationPillId` of each citation chip in the card. The pills are in
   * `result.citationPills`; look them up by `citationPillId`. Omitted when the card has no
   * citation.
   */
  citationPillIds?: number[];
  kind?: Kind;
  /**
   * Inline product: the category that ChatGPT gives to the entity in the card title, such as
   * `brand`, `software`, `local_business` or `tv_show`. ChatGPT sets the values, and new values can
   * occur. `null` when the card title has no entity. Not on shopping card products.
   */
  entityCategory?: string | null;
  /**
   * Inline product: the merchant links on the call-to-action lines of the gpt-6 product card, such
   * as "Acheter chez TennisPro". A citation chip, an offer of the product sheet and a link in the
   * card text are not call-to-action links. An empty array when the card has no call-to-action
   * line, and on an inline product that is not a gpt-6 card. Not on shopping card products.
   */
  ctaLinks?: CtaLink[];
  /**
   * Current price. On a gpt-6 card with no listing, the price text of the card. A line with no
   * currency, such as a rating or an address, is not a price.
   */
  price?: string;
  /** Product category or style tag */
  featuredTag?: string;
  /** Product rating (0-5) */
  rating?: number;
  /** Number of reviews */
  numReviews?: number;
  /** Product image URLs */
  imageUrls?: string[];
  /** Product identifier */
  id?: string;
  /** Product variants (size, color, etc.) */
  variants?: unknown;
  /** Shopping offers with pricing details from different merchants */
  offers?: ShoppingOffer[];
  ratingGroupedCitation?: RatingGroupedCitationVariantZrdppf;
  /** Data provider identifier */
  provider?: string;
  /** List of data providers */
  providers?: string[];
  productLookupKey?: ProductLookupKeyVariantSbtlau;
  productLookupData?: ProductLookupDataVariantMacssy;
  showcaseMetadata?: ShowcaseMetadataVariantHlobdb;
  /** Whether to show price disclosure */
  showPriceDisclosure?: boolean;
  analyticsMeta?: AnalyticsMetaVariantSvgbpx;
  /** Sources of product metadata */
  metadataSources?: string[];
  /** UUID for product event tracking */
  productEventUuid?: string;
  /**
   * Broad shopping query ChatGPT generated for this product (extracted from
   * product_lookup_key.data). Useful for understanding the search intent behind the recommendation.
   */
  generatedProductQuery?: string;
  productDetails?: ProductDetailsVariantOhrifp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shoppingProductSchema: Schema<ShoppingProduct> = s.object<ShoppingProduct>(
  {
    title: s.optional(s.string()),
    position: s.optional(s.int()),
    url: s.optional(s.string()),
    description: s.optional(s.string()),
    subtitle: s.optional(s.string()),
    attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
    citationPillIds: s.optional(s.array(s.int())),
    kind: s.optional(s.lazy(() => kindSchema)),
    entityCategory: s.optionalNullable(s.string()),
    ctaLinks: s.optional(s.array(s.lazy(() => ctaLinkSchema))),
    price: s.optional(s.string()),
    featuredTag: s.optional(s.string()),
    rating: s.optional(s.float64()),
    numReviews: s.optional(s.int()),
    imageUrls: s.optional(s.array(s.string())),
    id: s.optional(s.string()),
    variants: s.optional(s.unknown()),
    offers: s.optional(s.array(s.lazy(() => shoppingOfferSchema))),
    ratingGroupedCitation: s.optional(s.lazy(() => ratingGroupedCitationVariantZrdppfSchema)),
    provider: s.optional(s.string()),
    providers: s.optional(s.array(s.string())),
    productLookupKey: s.optional(s.lazy(() => productLookupKeyVariantSbtlauSchema)),
    productLookupData: s.optional(s.lazy(() => productLookupDataVariantMacssySchema)),
    showcaseMetadata: s.optional(s.lazy(() => showcaseMetadataVariantHlobdbSchema)),
    showPriceDisclosure: s.optional(s.boolean()),
    analyticsMeta: s.optional(s.lazy(() => analyticsMetaVariantSvgbpxSchema)),
    metadataSources: s.optional(s.array(s.string())),
    productEventUuid: s.optional(s.string()),
    generatedProductQuery: s.optional(s.string()),
    productDetails: s.optional(s.lazy(() => productDetailsVariantOhrifpSchema)),
    _keysMap: {
      featuredTag: "featured_tag",
      numReviews: "num_reviews",
      imageUrls: "image_urls",
      ratingGroupedCitation: "rating_grouped_citation",
      productLookupKey: "product_lookup_key",
      productLookupData: "product_lookup_data",
      showcaseMetadata: "showcase_metadata",
      showPriceDisclosure: "show_price_disclosure",
      analyticsMeta: "analytics_meta",
      metadataSources: "metadata_sources",
      productEventUuid: "product_event_uuid",
    },
  },
  { additionalProperties: s.json() },
);
