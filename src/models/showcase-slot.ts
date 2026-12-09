import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { placementSchema, type Placement } from "./placement.js";
import { positionSchema, type Position } from "./position.js";

/** Single visual slot inside a product showcase */
export type ShowcaseSlot = {
  fit?: string;
  position?: Position;
  zoom?: number;
  placement?: Placement;
  imageBlendMode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const showcaseSlotSchema: Schema<ShowcaseSlot> = s.object<ShowcaseSlot>(
  {
    fit: s.optional(s.string()),
    position: s.optional(s.lazy(() => positionSchema)),
    zoom: s.optional(s.float64()),
    placement: s.optional(s.lazy(() => placementSchema)),
    imageBlendMode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
