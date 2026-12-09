import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Item = {
  /** Position within the carousel (1-indexed) */
  position: number;
  /** Site name as shown. In the EU places unit, the website label of the place. */
  source: string;
  /**
   * Page title on "Find results on", job sites and place sites cards. The place name in the EU
   * places unit. Present only when Google shows one.
   */
  title?: string;
  /** URL of the page. Empty when cloro did not resolve the link */
  link: string;
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect. The sibling link field holds
   * the destination cloro resolved it to, or is empty, missing or a `google.com/goto` URL when the
   * link is not resolved yet. In that case, resolve this value with `POST /v1/monitor/google/goto`.
   */
  redirectLink?: string;
  /** Opening-hours text as shown on the card. Only on cards of the EU places unit. */
  hours?: string;
  /** Price band as shown on the card. Only on cards of the EU places unit. */
  price?: string;
  /** Business category as shown on the card. Only on cards of the EU places unit. */
  type?: string;
  /** Address as shown on the card. Only on cards of the EU places unit. */
  address?: string;
  /** Phone number as shown on the card. Only on cards of the EU places unit. */
  phone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemSchema: Schema<Item> = s.object<Item>(
  {
    position: s.float64(),
    source: s.string(),
    title: s.optional(s.string()),
    link: s.string(),
    redirectLink: s.optional(s.string()),
    hours: s.optional(s.string()),
    price: s.optional(s.string()),
    type: s.optional(s.string()),
    address: s.optional(s.string()),
    phone: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
