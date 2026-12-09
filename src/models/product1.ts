import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceProduct1Schema, type PriceProduct1 } from "./price-product1.js";
import { supplierProduct1Schema, type SupplierProduct1 } from "./supplier-product1.js";

export type Product1 = {
  /** Position in page order (1-indexed), across the sites */
  position: number;
  /** Product name as shown */
  title: string;
  /**
   * The product's page on the comparison site. Omitted for Google Shopping, whose cards open
   * Google's product viewer.
   */
  link?: string;
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect. The sibling link field holds
   * the destination cloro resolved it to, or is empty, missing or a `google.com/goto` URL when the
   * link is not resolved yet. In that case, resolve this value with `POST /v1/monitor/google/goto`.
   */
  redirectLink?: string;
  price?: PriceProduct1;
  /** `true` if the product's site is open on the page */
  expanded: boolean;
  supplier: SupplierProduct1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const product1Schema: Schema<Product1> = s.object<Product1>(
  {
    position: s.float64(),
    title: s.string(),
    link: s.optional(s.string()),
    redirectLink: s.optional(s.string()),
    price: s.optional(s.lazy(() => priceProduct1Schema)),
    expanded: s.boolean(),
    supplier: supplierProduct1Schema,
  },
  { additionalProperties: s.json() },
);
