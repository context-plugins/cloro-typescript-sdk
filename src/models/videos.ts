import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { item1Schema, type Item1 } from "./item1.js";

/**
 * Cards of Google's Videos carousel, on desktop and mobile. The videos of the AI Overview are in
 * `aioverview`, not here. The field is omitted from `result` when the SERP has no Videos carousel.
 */
export type Videos = {
  /** The cards, in page order */
  items: Item1[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videosSchema: Schema<Videos> = s.object<Videos>(
  {
    items: s.array(s.lazy(() => item1Schema)),
  },
  { additionalProperties: s.json() },
);
