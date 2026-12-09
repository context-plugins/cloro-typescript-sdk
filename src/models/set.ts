import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Set = {
  /** Games in the set, as shown */
  games: string;
  /** Points of the player in the tiebreak, as a string. Present only after a tiebreak. */
  tiebreak?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setSchema: Schema<Set> = s.object<Set>(
  {
    games: s.string(),
    tiebreak: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
