import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceVariantZxlcoeSchema, type PriceVariantZxlcoe } from "./price-variant-zxlcoe.js";
import { priceWithFeesTicketSchema, type PriceWithFeesTicket } from "./price-with-fees-ticket.js";

export type Ticket = {
  /** Name of the seller (e.g. "Ticketmaster", "Bandsintown") */
  source: string;
  /** URL of the seller's page for the event. Empty when cloro did not resolve the link */
  link: string;
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect. The sibling link field holds
   * the destination cloro resolved it to, or is empty, missing or a `google.com/goto` URL when the
   * link is not resolved yet. In that case, resolve this value with `POST /v1/monitor/google/goto`.
   */
  redirectLink?: string;
  /** URL of the seller's logo */
  icon?: string;
  price?: PriceVariantZxlcoe;
  priceWithFees?: PriceWithFeesTicket;
  /** `true` when Google marks the seller as the official one, `false` otherwise */
  officialSeller: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ticketSchema: Schema<Ticket> = s.object<Ticket>(
  {
    source: s.string(),
    link: s.string(),
    redirectLink: s.optional(s.string()),
    icon: s.optional(s.string()),
    price: s.optional(s.lazy(() => priceVariantZxlcoeSchema)),
    priceWithFees: s.optional(s.lazy(() => priceWithFeesTicketSchema)),
    officialSeller: s.boolean(),
  },
  { additionalProperties: s.json() },
);
