import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * EU hotel unit: the booking site of the hotel. Google opens one site. The hotels of the other
 * sites are also returned, with `expanded: false` on their supplier.
 */
export type Supplier3 = {
  /** Booking site */
  name: string;
  /** `true` if this booking site is open on the page */
  expanded: boolean;
  /** Domain of the booking site */
  domain?: string;
  /** The "See more on …" page of the booking site */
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

export const supplier3Schema: Schema<Supplier3> = s.object<Supplier3>(
  {
    name: s.string(),
    expanded: s.boolean(),
    domain: s.optional(s.string()),
    link: s.optional(s.string()),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
