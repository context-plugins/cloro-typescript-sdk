import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statSchema, type Stat } from "./stat.js";

export type StatsCardKnowledgeGraph = {
  /** Context label for the stats (e.g. season or year) */
  context?: string;
  /** Individual stat items */
  stats?: Stat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statsCardKnowledgeGraphSchema: Schema<StatsCardKnowledgeGraph> =
  s.object<StatsCardKnowledgeGraph>(
    {
      context: s.optional(s.string()),
      stats: s.optional(s.array(s.lazy(() => statSchema))),
    },
    { additionalProperties: s.json() },
  );
