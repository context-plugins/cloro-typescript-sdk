import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Where the ad appeared on the SERP. `top`/`bottom` are text-ad blocks, `middle` covers
 * direct/in-content ads, `rhs` is the right-hand-side sponsored-products carousel. A hotel card
 * inside a text ad has the `blockPosition` of that text ad.
 */
export const BlockPosition1 = {
  Top: "top",
  Bottom: "bottom",
  Middle: "middle",
  Rhs: "rhs",
} as const;
export type BlockPosition1 = (typeof BlockPosition1)[keyof typeof BlockPosition1] | (string & {});

export const blockPosition1Schema: EnumSchema<BlockPosition1> = s.enumOf<BlockPosition1>(BlockPosition1);
