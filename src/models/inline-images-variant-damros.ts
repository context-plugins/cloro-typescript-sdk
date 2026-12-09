import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { image2Schema, type Image2 } from "./image2.js";

export type InlineImagesVariantDamros = {
  /** The tiles, in page order */
  images?: Image2[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineImagesVariantDamrosSchema: Schema<InlineImagesVariantDamros> =
  s.object<InlineImagesVariantDamros>(
    {
      images: s.optional(s.array(s.lazy(() => image2Schema))),
    },
    { additionalProperties: s.json() },
  );
