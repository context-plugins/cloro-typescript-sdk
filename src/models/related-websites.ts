import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemSchema, type Item } from "./item.js";

/**
 * Google's carousel of site cards: "Related websites", "Find results on", a list of pages on other
 * sites under a heading of its own ("Job sites", "Place sites"), or the websites of the places next
 * to the EU places unit. The field is omitted from `result` when the SERP has no such carousel.
 */
export type RelatedWebsites = {
  /**
   * Label of the carousel as shown, in the language of the SERP. Present only when Google shows
   * one.
   */
  heading?: string;
  /** Site cards, in the order shown */
  items: Item[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedWebsitesSchema: Schema<RelatedWebsites> = s.object<RelatedWebsites>(
  {
    heading: s.optional(s.string()),
    items: s.array(s.lazy(() => itemSchema)),
  },
  { additionalProperties: s.json() },
);
