import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oldPriceShoppingCard3Schema, type OldPriceShoppingCard3 } from "./old-price-shopping-card3.js";
import { priceVariantSfsshpSchema, type PriceVariantSfsshp } from "./price-variant-sfsshp.js";
import { snippetLinkInternalSchema, snippetLinkSchema, type SnippetLink } from "./snippet-link.js";

export type ShoppingCard3 = {
  /** Product title */
  title?: string;
  price?: PriceVariantSfsshp;
  /** Merchant/store name */
  store?: string;
  /** Product rating */
  rating?: number;
  /** Review count */
  reviews?: string;
  /** Product image */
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
  oldPrice?: OldPriceShoppingCard3;
  /** Product description snippet */
  snippet?: string;
  /** Links found within the product snippet */
  snippetLinks?: SnippetLink[];
  /** 1-indexed rank across the `shoppingCards` array in DOM/render order. */
  position?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shoppingCard3Properties: s.Shape<ShoppingCard3> = {
  title: s.optional(s.string()),
  price: s.optional(s.lazy(() => priceVariantSfsshpSchema)),
  store: s.optional(s.string()),
  rating: s.optional(s.float64()),
  reviews: s.optional(s.string()),
  thumbnail: s.optional(s.string()),
  productLink: s.optional(s.string()),
  productResultToken: s.optional(s.string()),
  productDocid: s.optional(s.string()),
  oldPrice: s.optional(s.lazy(() => oldPriceShoppingCard3Schema)),
  snippet: s.optional(s.string()),
  snippetLinks: s.optional(s.array(s.lazy(() => snippetLinkInternalSchema))),
  position: s.optional(s.int()),
};

export const shoppingCard3InternalSchema: Schema<ShoppingCard3> = s.object<ShoppingCard3>(
  shoppingCard3Properties,
  { additionalProperties: s.json() },
);

export const shoppingCard3Schema: Schema<ShoppingCard3> = s.lazySchema(() =>
  s.object<ShoppingCard3>(
    {
      ...shoppingCard3Properties,
      thumbnail: s.optional(s.string().check(s.url())),
      productLink: s.optional(s.string().check(s.url())),
      snippetLinks: s.optional(s.array(s.lazy(() => snippetLinkSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
