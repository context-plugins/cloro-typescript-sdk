import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RatingKnowledgeGraph = {
  /** Star rating value */
  rating?: string;
  /** Number of reviews */
  count?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ratingKnowledgeGraphSchema: Schema<RatingKnowledgeGraph> = s.object<RatingKnowledgeGraph>(
  {
    rating: s.optional(s.string()),
    count: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
