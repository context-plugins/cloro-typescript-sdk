import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailSchema, type Detail } from "./detail.js";

export type Place = {
  /** 0-based position of the place in this array */
  index: number;
  /**
   * Name of the place in its Bing listing. When Bing cites no listing, the heading of the place in
   * the answer.
   */
  title: string;
  /** Bing listing ID. Omitted when Bing cites no listing for the place. */
  placeId?: string;
  /** URL of the Bing listing. Omitted when Bing cites no listing for the place. */
  link?: string;
  /**
   * Phone number, from the phone link or from a line that holds only a phone number. Omitted when
   * the answer gives none.
   */
  phone?: string;
  /**
   * Each line of the place that starts with a bold label and a colon, as Bing wrote it, in answer
   * order. The labels follow the answer's language, so read the address and hours here. Empty when
   * Bing writes the place with no labeled lines.
   */
  details: Detail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placeSchema: Schema<Place> = s.object<Place>(
  {
    index: s.int(),
    title: s.string(),
    placeId: s.optional(s.string()),
    link: s.optional(s.string()),
    phone: s.optional(s.string()),
    details: s.array(s.lazy(() => detailSchema)),
  },
  { additionalProperties: s.json() },
);
