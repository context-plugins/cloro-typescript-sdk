import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceDetailsOfferSchema, type PriceDetailsOffer } from "./price-details-offer.js";
import { tagOfferSchema, type TagOffer } from "./tag-offer.js";

export type Offer = {
  /** Merchant name */
  merchantName?: string;
  /** Third-party seller on the marketplace */
  marketplaceSeller?: string | null;
  /** Seller name */
  sellerName?: string;
  /** Product brand. Set on only some offers, so often `null` or absent. */
  brand?: string | null;
  /** Product name as listed by merchant */
  productName?: string;
  /** Offer URL with ChatGPT attribution */
  url?: string;
  /** Offer price */
  price?: string;
  /** Stock and delivery information */
  details?: string;
  /** Offer availability status */
  available?: boolean;
  /** Whether offer can be checked out directly */
  checkoutable?: boolean;
  priceDetails?: PriceDetailsOffer;
  tag?: TagOffer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const offerSchema: Schema<Offer> = s.object<Offer>(
  {
    merchantName: s.optional(s.string()),
    marketplaceSeller: s.optionalNullable(s.string()),
    sellerName: s.optional(s.string()),
    brand: s.optionalNullable(s.string()),
    productName: s.optional(s.string()),
    url: s.optional(s.string()),
    price: s.optional(s.string()),
    details: s.optional(s.string()),
    available: s.optional(s.boolean()),
    checkoutable: s.optional(s.boolean()),
    priceDetails: s.optional(s.lazy(() => priceDetailsOfferSchema)),
    tag: s.optional(s.lazy(() => tagOfferSchema)),
    _keysMap: {
      merchantName: "merchant_name",
      marketplaceSeller: "marketplace_seller",
      sellerName: "seller_name",
      productName: "product_name",
      priceDetails: "price_details",
    },
  },
  { additionalProperties: s.json() },
);
