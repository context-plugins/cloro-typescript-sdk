import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksLocalResultSchema, type LinksLocalResult } from "./links-local-result.js";
import { supplierLocalResultSchema, type SupplierLocalResult } from "./supplier-local-result.js";

export type LocalResult = {
  /** Position within the pack (1-indexed) */
  position: number;
  /** Business name as displayed on the SERP */
  title: string;
  /** Google entity id for the place */
  placeId?: string;
  /**
   * Google's numeric place id (CID) as a decimal string. `https://maps.google.com/?cid=<cid>` opens
   * the place. Not sent for the newer layout that most German, French, Spanish, Italian, Danish and
   * Polish SERPs use.
   */
  cid?: string;
  /** Google viewer URL for the place: the page that opens when you click the place on the SERP */
  link?: string;
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect. The sibling link field holds
   * the destination cloro resolved it to, or is empty, missing or a `google.com/goto` URL when the
   * link is not resolved yet. In that case, resolve this value with `POST /v1/monitor/google/goto`.
   */
  redirectLink?: string;
  /** Rating as displayed by Google. Out of 5, or out of `ratingScale` when present. */
  rating?: number;
  /** Scale of `rating` (`5` or `10`), when the card shows it. Without it, `rating` is out of 5. */
  ratingScale?: number;
  /**
   * Review count as displayed by Google (e.g. "26K"). Free-form string — not normalized to a
   * number.
   */
  reviews?: string;
  /** Price band as displayed by Google (e.g. "$10–20"). Currency symbol matches the locale. */
  price?: string;
  /** Business category (e.g. "Pizza", "Plumber") */
  type?: string;
  /** Years-in-business badge, when shown (typical on service-style packs) */
  yearsInBusiness?: string;
  /** Street address or locality as displayed on the SERP */
  address?: string;
  /**
   * Phone number. Desktop gives the number as Google displays it (e.g. "(702) 777-3777"). Mobile
   * gives the number from the card's Call button (e.g. "+17027773777"). When the card does not show
   * it, it comes from the place data in the page.
   */
  phone?: string;
  /** Opening-hours text as displayed (e.g. "Open · Closes 11 PM", "Open 24 hours") */
  hours?: string;
  /** Trailing snippet — a review quote or a service-options line */
  description?: string;
  links?: LinksLocalResult;
  supplier?: SupplierLocalResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const localResultProperties: s.Shape<LocalResult> = {
  position: s.float64(),
  title: s.string(),
  placeId: s.optional(s.string()),
  cid: s.optional(s.string()),
  link: s.optional(s.string()),
  redirectLink: s.optional(s.string()),
  rating: s.optional(s.float64()),
  ratingScale: s.optional(s.float64()),
  reviews: s.optional(s.string()),
  price: s.optional(s.string()),
  type: s.optional(s.string()),
  yearsInBusiness: s.optional(s.string()),
  address: s.optional(s.string()),
  phone: s.optional(s.string()),
  hours: s.optional(s.string()),
  description: s.optional(s.string()),
  links: s.optional(s.lazy(() => linksLocalResultSchema)),
  supplier: s.optional(s.lazy(() => supplierLocalResultSchema)),
};

export const localResultInternalSchema: Schema<LocalResult> = s.object<LocalResult>(localResultProperties, {
  additionalProperties: s.json(),
});

export const localResultSchema: Schema<LocalResult> = s.lazySchema(() =>
  s.object<LocalResult>(
    {
      ...localResultProperties,
      link: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
