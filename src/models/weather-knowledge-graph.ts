import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WeatherKnowledgeGraph = {
  /** Temperature as displayed */
  temperature?: string;
  /** Weather condition */
  condition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const weatherKnowledgeGraphSchema: Schema<WeatherKnowledgeGraph> = s.object<WeatherKnowledgeGraph>(
  {
    temperature: s.optional(s.string()),
    condition: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
