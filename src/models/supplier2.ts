import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Booking site that offers the flight, in a route block. It has no `redirectLink`: Google does not
 * serve this `link` as a redirect.
 */
export type Supplier2 = {
  /** Name of the booking site */
  name: string;
  /** `true` if the page shows the flights of this site without a click */
  expanded: boolean;
  /** Website of the booking site */
  domain?: string;
  /**
   * The "See more" link of the site: Google's link to the page of the site for the search
   * (`/travel/clk/g`), or a Google Flights page for Google Flights
   */
  link?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supplier2Schema: Schema<Supplier2> = s.object<Supplier2>(
  {
    name: s.string(),
    expanded: s.boolean(),
    domain: s.optional(s.string()),
    link: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
