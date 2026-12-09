import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { teamSchema, type Team } from "./team.js";

export type Game = {
  /** Teams or players, in the order shown */
  teams: Team[];
  /** State of the game as shown ("Final", "Q2 - 06:18", "Completed") */
  status?: string;
  /** Day label as shown ("Yesterday") */
  date?: string;
  /** Start time (ISO 8601), on games of the match list */
  startTime?: string;
  /** Tennis: the draw on a tournament page, or the tournament on a player page */
  group?: string;
  /** Tennis: the round ("Round of 32") */
  round?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameSchema: Schema<Game> = s.object<Game>(
  {
    teams: s.array(s.lazy(() => teamSchema)),
    status: s.optional(s.string()),
    date: s.optional(s.string()),
    startTime: s.optional(s.string()),
    group: s.optional(s.string()),
    round: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
