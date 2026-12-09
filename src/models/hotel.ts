import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceHotelSchema, type PriceHotel } from "./price-hotel.js";
import { supplierHotelSchema, type SupplierHotel } from "./supplier-hotel.js";

export type Hotel = {
  /** Position in the block (1-indexed), across the booking sites of the EU hotel unit */
  position: number;
  /** Hotel name */
  name: string;
  price?: PriceHotel;
  /** Rating. Out of 5, or out of `ratingScale` when it is present. */
  rating?: number;
  /**
   * Maximum of the rating, when Google shows it (`10` for "9/10"). Without it, the rating is out of
   * 5.
   */
  ratingScale?: number;
  /** Review count as shown ("1.7K", "1,2 k") */
  reviews?: string;
  /** Hotel class as shown */
  starClass?: string;
  /** Deal label as shown ("Great deal", "Great price") */
  deal?: string;
  /** Latitude of the hotel on the map of the pack */
  latitude?: number;
  /** Longitude of the hotel on the map of the pack */
  longitude?: number;
  /**
   * Page of the hotel: Google Travel, the booking site, a Google search for the hotel, or the
   * website of the hotel
   */
  link?: string;
  /** EU hotel websites: the website as shown */
  source?: string;
  supplier?: SupplierHotel;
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

export const hotelSchema: Schema<Hotel> = s.object<Hotel>(
  {
    position: s.float64(),
    name: s.string(),
    price: s.optional(s.lazy(() => priceHotelSchema)),
    rating: s.optional(s.float64()),
    ratingScale: s.optional(s.float64()),
    reviews: s.optional(s.string()),
    starClass: s.optional(s.string()),
    deal: s.optional(s.string()),
    latitude: s.optional(s.float64()),
    longitude: s.optional(s.float64()),
    link: s.optional(s.string()),
    source: s.optional(s.string()),
    supplier: s.optional(s.lazy(() => supplierHotelSchema)),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
