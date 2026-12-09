import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maxPriceDepartureSchema, type MaxPriceDeparture } from "./max-price-departure.js";
import { priceWithRequiredValueSchema, type PriceWithRequiredValue } from "./price-with-required-value.js";
import { supplierDepartureSchema, type SupplierDeparture } from "./supplier-departure.js";

export type Departure = {
  /** Position in page order (1-indexed), across the booking sites of the EU route unit */
  position: number;
  /** Departure time as shown ("06:29", "5:10 am") */
  departureTime: string;
  /** Arrival time as shown */
  arrivalTime: string;
  /** Number of days after the departure day, when the trip arrives on a later day */
  arrivalDayOffset?: number;
  /** Duration as shown */
  duration?: string;
  /** Changes as shown */
  changes?: string;
  price?: PriceWithRequiredValue;
  maxPrice?: MaxPriceDeparture;
  /** Company or train as shown, or "Multiple trains" */
  operator?: string;
  /** `true` if the page shows the departure without a click */
  expanded: boolean;
  supplier?: SupplierDeparture;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const departureSchema: Schema<Departure> = s.object<Departure>(
  {
    position: s.float64(),
    departureTime: s.string(),
    arrivalTime: s.string(),
    arrivalDayOffset: s.optional(s.float64()),
    duration: s.optional(s.string()),
    changes: s.optional(s.string()),
    price: s.optional(s.lazy(() => priceWithRequiredValueSchema)),
    maxPrice: s.optional(s.lazy(() => maxPriceDepartureSchema)),
    operator: s.optional(s.string()),
    expanded: s.boolean(),
    supplier: s.optional(s.lazy(() => supplierDepartureSchema)),
  },
  { additionalProperties: s.json() },
);
