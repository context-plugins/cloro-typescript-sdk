import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagOffer = {
  /** Tag text */
  text?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagOfferSchema: Schema<TagOffer> = s.object<TagOffer>(
  {
    text: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
