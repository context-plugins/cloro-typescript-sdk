import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sub-type discriminator. TEXT ads carry `domain` + `description`; SHOPPING ads carry `price` +
 * `store` (+ optional `old_price`). Always present.
 */
export const Type6 = {
  Text: "TEXT",
  Shopping: "SHOPPING",
} as const;
export type Type6 = (typeof Type6)[keyof typeof Type6] | (string & {});

export const type6Schema: EnumSchema<Type6> = s.enumOf<Type6>(Type6);
