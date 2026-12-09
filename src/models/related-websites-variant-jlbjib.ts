import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemSchema, type Item } from "./item.js";

export type RelatedWebsitesVariantJlbjib = {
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

export const relatedWebsitesVariantJlbjibSchema: Schema<RelatedWebsitesVariantJlbjib> =
  s.object<RelatedWebsitesVariantJlbjib>(
    {
      heading: s.optional(s.string()),
      items: s.array(s.lazy(() => itemSchema)),
    },
    { additionalProperties: s.json() },
  );
