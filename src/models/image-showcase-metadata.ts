import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageShowcaseMetadata = {
  url: string;
  width?: number;
  height?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageShowcaseMetadataSchema: Schema<ImageShowcaseMetadata> = s.object<ImageShowcaseMetadata>(
  {
    url: s.string(),
    width: s.optional(s.float64()),
    height: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
