import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `SHOPPING_CARD` for a card of the sponsored product carousel, `RESULT` for a text ad */
export const Type = {
  ShoppingCard: "SHOPPING_CARD",
  Result: "RESULT",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
