import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Inline product: what the card is. `product`: a shop product. It has a listing (`id`, `offers`) or
 * a product reference in the ChatGPT answer. `entity`: a card whose title is a named entity in the
 * ChatGPT answer, such as a brand, a company, a software or a TV show. `row`: any other card, such
 * as "Coffee capsules". Not on shopping card products.
 */
export const Kind = {
  Product: "product",
  Entity: "entity",
  Row: "row",
} as const;
export type Kind = (typeof Kind)[keyof typeof Kind] | (string & {});

export const kindSchema: EnumSchema<Kind> = s.enumOf<Kind>(Kind);
