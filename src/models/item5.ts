import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A merchant. Some merchants show a price range, a rating or both in place of the description. Each
 * field that is not required is present only when Google shows it.
 */
export type Item5 = {
  /** Position in page order (1-indexed) */
  position: number;
  /** Merchant name as shown */
  merchant: string;
  /** URL of the merchant's page */
  link: string;
  /** `true` if the page shows the merchant without a click */
  expanded: boolean;
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect. The sibling link field holds
   * the destination cloro resolved it to, or is empty, missing or a `google.com/goto` URL when the
   * link is not resolved yet. In that case, resolve this value with `POST /v1/monitor/google/goto`.
   */
  redirectLink?: string;
  /** Title of the merchant's page */
  title?: string;
  /** Text under the title */
  description?: string;
  /** Price range as shown, in the language of the SERP */
  priceRange?: string;
  /** Rating */
  rating?: number;
  /** Number of reviews as shown. Free-form string, not normalized to a number. */
  reviews?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const item5Schema: Schema<Item5> = s.object<Item5>(
  {
    position: s.float64(),
    merchant: s.string(),
    link: s.string(),
    expanded: s.boolean(),
    redirectLink: s.optional(s.string()),
    title: s.optional(s.string()),
    description: s.optional(s.string()),
    priceRange: s.optional(s.string()),
    rating: s.optional(s.float64()),
    reviews: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
