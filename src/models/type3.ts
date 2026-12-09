import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `RESULT` for a text ad. `SHOPPING_CARD` for a card in a shopping carousel or in a side-rail
 * carousel (for example tours or vehicles)
 */
export const Type3 = {
  Result: "RESULT",
  ShoppingCard: "SHOPPING_CARD",
} as const;
export type Type3 = (typeof Type3)[keyof typeof Type3] | (string & {});

export const type3Schema: EnumSchema<Type3> = s.enumOf<Type3>(Type3);
