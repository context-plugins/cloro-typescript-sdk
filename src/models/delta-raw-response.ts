import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentSchema, type Content } from "./content.js";

export type DeltaRawResponse = {
  content?: Content[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deltaRawResponseSchema: Schema<DeltaRawResponse> = s.object<DeltaRawResponse>(
  {
    content: s.optional(s.array(s.lazy(() => contentSchema))),
  },
  { additionalProperties: s.json() },
);
