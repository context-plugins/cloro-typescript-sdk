import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { averagePriceAreaSchema, type AveragePriceArea } from "./average-price-area.js";
import { hotelSchema, type Hotel } from "./hotel.js";

export type Area = {
  /** Area */
  name: string;
  averagePrice?: AveragePriceArea;
  /** Line beside the average price ("Neighborhood", "Park and garden") */
  description?: string;
  /** `true` if the area is open on the page */
  expanded: boolean;
  /** The hotels of the area, with the same fields as the hotels of the block */
  hotels: Hotel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const areaSchema: Schema<Area> = s.object<Area>(
  {
    name: s.string(),
    averagePrice: s.optional(s.lazy(() => averagePriceAreaSchema)),
    description: s.optional(s.string()),
    expanded: s.boolean(),
    hotels: s.array(s.lazy(() => hotelSchema)),
  },
  { additionalProperties: s.json() },
);
