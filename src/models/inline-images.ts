import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { image2Schema, type Image2 } from "./image2.js";

/**
 * Tiles of Google's Images block, on desktop and mobile: the ones the page shows, then the ones
 * behind "Show more images", with `expanded: false`. The field is omitted from `result` when the
 * SERP has no Images block.
 */
export type InlineImages = {
  /** The tiles, in page order */
  images?: Image2[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineImagesSchema: Schema<InlineImages> = s.object<InlineImages>(
  {
    images: s.optional(s.array(s.lazy(() => image2Schema))),
  },
  { additionalProperties: s.json() },
);
