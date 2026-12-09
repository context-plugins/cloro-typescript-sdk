import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Discriminates plain text ads (`RESULT`) from shopping-style sponsored cards (`SHOPPING_CARD`).
 * Shopping cards appear in the right-hand-side PLA carousel, the top-of-page PLA carousel, the
 * top-of-page sponsored shopping-card carousels (vehicles, products, hotels, …), and the hotel-card
 * carousels inside some text ads.
 */
export const Type5 = {
  Result: "RESULT",
  ShoppingCard: "SHOPPING_CARD",
} as const;
export type Type5 = (typeof Type5)[keyof typeof Type5] | (string & {});

export const type5Schema: EnumSchema<Type5> = s.enumOf<Type5>(Type5);
