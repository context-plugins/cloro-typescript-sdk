import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backgroundSchema, type Background } from "./background.js";
import { imageShowcaseMetadataSchema, type ImageShowcaseMetadata } from "./image-showcase-metadata.js";
import { showcaseSlotSchema, type ShowcaseSlot } from "./showcase-slot.js";

/**
 * Visual showcase metadata attached to a shopping product (image, background, and per-slot
 * placement).
 */
export type ShowcaseMetadata = {
  image?: ImageShowcaseMetadata;
  background?: Background;
  /** Slot map keyed by slot identifier */
  slots?: Record<string, ShowcaseSlot>;
  /** Free-form debug metadata; opaque to clients */
  debug?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const showcaseMetadataSchema: Schema<ShowcaseMetadata> = s.object<ShowcaseMetadata>(
  {
    image: s.optional(s.lazy(() => imageShowcaseMetadataSchema)),
    background: s.optional(s.lazy(() => backgroundSchema)),
    slots: s.optional(
      s.record(
        s.string(),
        s.lazy(() => showcaseSlotSchema),
      ),
    ),
    debug: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
