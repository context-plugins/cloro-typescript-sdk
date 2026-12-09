import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { item1Schema, type Item1 } from "./item1.js";

export type VideosVariantAdkpxy = {
  /** The cards, in page order */
  items: Item1[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videosVariantAdkpxySchema: Schema<VideosVariantAdkpxy> = s.object<VideosVariantAdkpxy>(
  {
    items: s.array(s.lazy(() => item1Schema)),
  },
  { additionalProperties: s.json() },
);
