import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { areaSchema, type Area } from "./area.js";
import { hotelSchema, type Hotel } from "./hotel.js";

export type HotelResult = {
  /** Heading of the block, when shown. On mobile, a More hotels carousel has no title. */
  title?: string;
  /**
   * The hotels, in page order. Empty in Hotels in popular areas, where the hotels are in `areas`.
   */
  hotels: Hotel[];
  /**
   * Hotels in popular areas (mobile, United States): the areas. Google opens the first area. The
   * hotels of the other areas are also returned, with `expanded: false` on their area.
   */
  areas?: Area[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hotelResultSchema: Schema<HotelResult> = s.object<HotelResult>(
  {
    title: s.optional(s.string()),
    hotels: s.array(s.lazy(() => hotelSchema)),
    areas: s.optional(s.array(s.lazy(() => areaSchema))),
  },
  { additionalProperties: s.json() },
);
