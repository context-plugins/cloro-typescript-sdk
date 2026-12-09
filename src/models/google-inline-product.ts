import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  oldPriceGoogleInlineProductSchema,
  type OldPriceGoogleInlineProduct,
} from "./old-price-google-inline-product.js";
import {
  priceGoogleInlineProductSchema,
  type PriceGoogleInlineProduct,
} from "./price-google-inline-product.js";

export type GoogleInlineProduct = {
  /** Product title */
  title?: string;
  /** 1-indexed rank across the `inlineProducts` array in DOM/render order. */
  position?: number;
  price?: PriceGoogleInlineProduct;
  oldPrice?: OldPriceGoogleInlineProduct;
  /** Merchant/store name */
  store?: string;
  /** Average rating out of 5, from Google's product data. Absent when Google shows no rating. */
  rating?: number;
  /** Product image URL */
  thumbnail?: string;
  /** Direct product URL */
  productLink?: string;
  /**
   * Token for [`POST /v1/monitor/google/product`](/api-reference/endpoint/google/product), which
   * returns the product panel that this product opens. Expires five minutes after the scrape.
   * Present only when the product links to a Google product panel.
   */
  productResultToken?: string;
  /**
   * Google's ID for the product, read from `productLink`. The same product has the same value in
   * `shoppingCards`, `inlineProducts` and `productResults` of one response. Google can change the
   * value between responses, so do not use it to identify a product over time. Absent when the link
   * from Google has no ID.
   */
  productDocid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const googleInlineProductProperties: s.Shape<GoogleInlineProduct> = {
  title: s.optional(s.string()),
  position: s.optional(s.int()),
  price: s.optional(s.lazy(() => priceGoogleInlineProductSchema)),
  oldPrice: s.optional(s.lazy(() => oldPriceGoogleInlineProductSchema)),
  store: s.optional(s.string()),
  rating: s.optional(s.float64()),
  thumbnail: s.optional(s.string()),
  productLink: s.optional(s.string()),
  productResultToken: s.optional(s.string()),
  productDocid: s.optional(s.string()),
};

export const googleInlineProductInternalSchema: Schema<GoogleInlineProduct> = s.object<GoogleInlineProduct>(
  googleInlineProductProperties,
  { additionalProperties: s.json() },
);

export const googleInlineProductSchema: Schema<GoogleInlineProduct> = s.lazySchema(() =>
  s.object<GoogleInlineProduct>(
    {
      ...googleInlineProductProperties,
      thumbnail: s.optional(s.string().check(s.url())),
      productLink: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
