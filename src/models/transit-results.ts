import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cheapestVariantAnbtyqSchema, type CheapestVariantAnbtyq } from "./cheapest-variant-anbtyq.js";
import { departureSchema, type Departure } from "./departure.js";
import { websiteSchema, type Website } from "./website.js";

/**
 * Google's train and bus block (one block for both, and the result does not tell which), shown on
 * route queries ("train tickets london to manchester") and on some flight queries ("Consider taking
 * the train"). The key is omitted from `result` when the SERP has no transit block.
 */
export type TransitResults = {
  /** Heading of the block */
  title?: string;
  /** Origin in the route form: a station or a city */
  origin?: string;
  /** Destination in the route form */
  destination?: string;
  /** Date of the departures as shown */
  date?: string;
  /**
   * Duration of the fastest trip as shown. On the EU route unit, this value is in each `supplier`.
   */
  fastest?: string;
  cheapest?: CheapestVariantAnbtyq;
  /** Number of departures in one day */
  dailyDepartures?: number;
  /**
   * All the departures on the page, in page order. This includes the departures that the page shows
   * only after a click ("N earlier trains", "More options", a closed booking site), with `expanded:
   * false`.
   */
  departures?: Departure[];
  /** EU route unit: the transport websites next to the unit, one for each operator */
  websites?: Website[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitResultsSchema: Schema<TransitResults> = s.object<TransitResults>(
  {
    title: s.optional(s.string()),
    origin: s.optional(s.string()),
    destination: s.optional(s.string()),
    date: s.optional(s.string()),
    fastest: s.optional(s.string()),
    cheapest: s.optional(s.lazy(() => cheapestVariantAnbtyqSchema)),
    dailyDepartures: s.optional(s.float64()),
    departures: s.optional(s.array(s.lazy(() => departureSchema))),
    websites: s.optional(s.array(s.lazy(() => websiteSchema))),
  },
  { additionalProperties: s.json() },
);
