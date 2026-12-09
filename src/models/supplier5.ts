import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The comparison site. It has the same fields as the `supplier` of a place in the EU places unit of
 * `localResults`.
 */
export type Supplier5 = {
  /** Comparison site name (e.g. "beslist.nl", "Google") */
  name: string;
  /** `true` if this site is open on the page */
  expanded: boolean;
  /** Site's domain as shown */
  domain?: string;
  /**
   * The site's "Visit site" or "See more" link, after its products. For Google, the Shopping
   * results on Google.
   */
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

export const supplier5Schema: Schema<Supplier5> = s.object<Supplier5>(
  {
    name: s.string(),
    expanded: s.boolean(),
    domain: s.optional(s.string()),
    link: s.optional(s.string()),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
