import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Where the ad block is: above the results (`top`, which includes the shopping carousel), between
 * them (`middle`), below them (`bottom`), or in the side rail (`rhs`)
 */
export const BlockPosition = {
  Top: "top",
  Middle: "middle",
  Bottom: "bottom",
  Rhs: "rhs",
} as const;
export type BlockPosition = (typeof BlockPosition)[keyof typeof BlockPosition] | (string & {});

export const blockPositionSchema: EnumSchema<BlockPosition> = s.enumOf<BlockPosition>(BlockPosition);
