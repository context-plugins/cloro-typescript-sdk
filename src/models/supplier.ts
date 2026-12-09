import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The site that lists the place. Only in the EU places unit, where Google shows a list of suppliers
 * (Google, TheFork, UberEats, ...) instead of the local pack. Places from suppliers other than
 * Google have no `placeId`.
 */
export type Supplier = {
  /** Supplier name */
  name?: string;
  /** `true` if this supplier is open on the page */
  expanded?: boolean;
  /** Supplier's domain */
  domain?: string;
  /** The supplier's "See more on ..." page */
  link?: string;
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect. The sibling link field holds
   * the destination cloro resolved it to, or is empty, missing or a `google.com/goto` URL when the
   * link is not resolved yet. In that case, resolve this value with `POST /v1/monitor/google/goto`.
   */
  redirectLink?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supplierSchema: Schema<Supplier> = s.object<Supplier>(
  {
    name: s.optional(s.string()),
    expanded: s.optional(s.boolean()),
    domain: s.optional(s.string()),
    link: s.optional(s.string()),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
