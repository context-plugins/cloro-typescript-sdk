import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { option1Schema, type Option1 } from "./option1.js";

export type Flight = {
  /** Heading of the block */
  title?: string;
  /**
   * `true` if the block is open on the page. `false` when it is a closed section that the user
   * opens with a tap.
   */
  expanded: boolean;
  /** Origin of the search as shown */
  origin?: string;
  /** Destination of the search as shown. A widget that lists destinations has no `destination`. */
  destination?: string;
  /** Dates of the search of an EU block, as shown */
  dates?: string;
  /** Departure date in the form of the widget */
  departureDate?: string;
  /** Return date in the form of the widget. Absent for a one-way search. */
  returnDate?: string;
  /** Cabin class as shown */
  cabin?: string;
  /** Trip type as shown */
  tripType?: string;
  /** Passengers as shown */
  passengers?: string;
  /**
   * The rows, in page order, also the rows under "More". A row has only the fields that Google
   * shows for it: `airline` on airline rows, `destination` on destination rows, `origin` on origins
   * rows, `supplier` on route block rows.
   */
  options: Option1[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flightSchema: Schema<Flight> = s.object<Flight>(
  {
    title: s.optional(s.string()),
    expanded: s.boolean(),
    origin: s.optional(s.string()),
    destination: s.optional(s.string()),
    dates: s.optional(s.string()),
    departureDate: s.optional(s.string()),
    returnDate: s.optional(s.string()),
    cabin: s.optional(s.string()),
    tripType: s.optional(s.string()),
    passengers: s.optional(s.string()),
    options: s.array(s.lazy(() => option1Schema)),
  },
  { additionalProperties: s.json() },
);
