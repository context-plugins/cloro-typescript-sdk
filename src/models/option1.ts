import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceOption1Schema, type PriceOption1 } from "./price-option1.js";
import { supplierOption1Schema, type SupplierOption1 } from "./supplier-option1.js";

export type Option1 = {
  /** Position within the block (1-indexed) */
  position: number;
  /** City that the flights leave from, in an origins block */
  origin?: string;
  /** Destination of the row */
  destination?: string;
  /** Airline */
  airline?: string;
  supplier?: SupplierOption1;
  /** Website of the airline, in an airline websites block */
  domain?: string;
  price?: PriceOption1;
  /** Badge on the price */
  priceLabel?: string;
  /** Line under the price */
  priceNote?: string;
  /** Flight duration as shown */
  duration?: string;
  /**
   * Stops as shown. In an origins block, the number of flights in one day ("5 vuelos directos por
   * día").
   */
  stops?: string;
  /** Number of stops, in a route block. `0` for a direct flight. */
  stopCount?: number;
  /** Dates of the trip as shown */
  dates?: string;
  /** Google Flights page of the row, or Google's link to the airline (`/travel/clk/g`) */
  link?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const option1Schema: Schema<Option1> = s.object<Option1>(
  {
    position: s.float64(),
    origin: s.optional(s.string()),
    destination: s.optional(s.string()),
    airline: s.optional(s.string()),
    supplier: s.optional(s.lazy(() => supplierOption1Schema)),
    domain: s.optional(s.string()),
    price: s.optional(s.lazy(() => priceOption1Schema)),
    priceLabel: s.optional(s.string()),
    priceNote: s.optional(s.string()),
    duration: s.optional(s.string()),
    stops: s.optional(s.string()),
    stopCount: s.optional(s.float64()),
    dates: s.optional(s.string()),
    link: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
