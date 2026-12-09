import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksItem6Schema, type LinksItem6 } from "./links-item6.js";

/** A sight. Each field that is not required is present only when the sight's card shows it. */
export type Item6 = {
  /** Position in the block (1-indexed) */
  position: number;
  /** Name of the sight as shown */
  title: string;
  /** Google entity id of the sight, as on a local pack place */
  placeId?: string;
  /**
   * Google's numeric place id (CID) as a decimal string. `https://maps.google.com/?cid=<cid>` opens
   * the place. Tiles only.
   */
  cid?: string;
  /**
   * The sight's page in Google's viewer: the page that opens when you click the sight on the SERP.
   * Tiles only.
   */
  link?: string;
  /** Rating as shown, out of 5 */
  rating?: number;
  /** Review count as shown. Free-form string, not normalized to a number. */
  reviews?: string;
  /**
   * Ticket price as shown (e.g. "Free", "From €19.50"), or the price range of a place to eat (e.g.
   * "$1–10")
   */
  price?: string;
  /** Category as shown */
  type?: string;
  /** Opening state as shown (e.g. "Open", "Closed"). Tiles only. */
  hours?: string;
  links?: LinksItem6;
  /**
   * URL of the sight's photo on Google's image server. Omitted when the page embeds the photo
   * instead.
   */
  thumbnail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const item6Schema: Schema<Item6> = s.object<Item6>(
  {
    position: s.float64(),
    title: s.string(),
    placeId: s.optional(s.string()),
    cid: s.optional(s.string()),
    link: s.optional(s.string()),
    rating: s.optional(s.float64()),
    reviews: s.optional(s.string()),
    price: s.optional(s.string()),
    type: s.optional(s.string()),
    hours: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksItem6Schema)),
    thumbnail: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
