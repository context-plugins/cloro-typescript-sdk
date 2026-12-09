import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { setSchema, type Set } from "./set.js";

export type Team = {
  /** Team or player name */
  name: string;
  /** Score as a string, as shown. A tennis player has `sets` instead. */
  score?: string;
  /** Tennis: one entry for each set */
  sets?: Set[];
  /**
   * Always `true` when present: the player that Google marks as the winner. Omitted on the other
   * player.
   */
  winner?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamSchema: Schema<Team> = s.object<Team>(
  {
    name: s.string(),
    score: s.optional(s.string()),
    sets: s.optional(s.array(s.lazy(() => setSchema))),
    winner: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
