import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceVariantZxlcoeSchema, type PriceVariantZxlcoe } from "./price-variant-zxlcoe.js";
import { ticketSchema, type Ticket } from "./ticket.js";

export type Item3 = {
  /** Position within the block (1-indexed) */
  position: number;
  /** Name of the event */
  title?: string;
  /**
   * Google Knowledge Graph id of the event. Use it to match an event across queries and devices, or
   * to tell apart two events with the same name
   */
  kgmid?: string;
  /** Date label as shown (e.g. "Sat, Nov 14", "Tomorrow", "Nov 19") */
  date?: string;
  /** Date line as shown, with the start time when Google shows one */
  dateTime?: string;
  /** Venue of the event */
  venue?: string;
  /** City or district of the venue */
  location?: string;
  /** Short description shown on the card (e.g. "5K road race") */
  description?: string;
  /**
   * URL of Google's image of the event. Omitted when the page puts the image inline instead of a
   * link to it
   */
  thumbnail?: string;
  price?: PriceVariantZxlcoe;
  /**
   * The row's ticket sellers, in page order, including the ones the user sees when the row is
   * opened. A row with many sellers can hold more links than cloro resolves for one page. A ticket
   * whose link is not resolved has an empty `link`: pass its `redirectLink` to `POST
   * /v1/monitor/google/goto` to get the destination.
   */
  tickets?: Ticket[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const item3Schema: Schema<Item3> = s.object<Item3>(
  {
    position: s.float64(),
    title: s.optional(s.string()),
    kgmid: s.optional(s.string()),
    date: s.optional(s.string()),
    dateTime: s.optional(s.string()),
    venue: s.optional(s.string()),
    location: s.optional(s.string()),
    description: s.optional(s.string()),
    thumbnail: s.optional(s.string()),
    price: s.optional(s.lazy(() => priceVariantZxlcoeSchema)),
    tickets: s.optional(s.array(s.lazy(() => ticketSchema))),
  },
  { additionalProperties: s.json() },
);
