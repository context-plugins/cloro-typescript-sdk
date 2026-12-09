import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameSchema, type Game } from "./game.js";
import { leaderSchema, type Leader } from "./leader.js";
import { squadSchema, type Squad } from "./squad.js";
import { standingSchema, type Standing } from "./standing.js";

/**
 * Google's sports block for a league, a team, a player or a tournament, with standings tables,
 * games, a squad or stat leaders. The key is omitted from `result` when the SERP has no sports
 * block. The block has at least one of `standings`, `games`, `squad` and `leaders`. A field that is
 * not in a `required` list is present only when Google shows it.
 */
export type SportsResults = {
  /** Heading of the block: the league, the team or the tournament */
  title?: string;
  /**
   * Line under the title of a single-competitor block, for example the dates of a tournament or the
   * country of a player
   */
  subtitle?: string;
  /** Season shown in the season selector of the block */
  season?: string;
  /**
   * Standings tables. Google serves the visible part of a table: the rows near the top, or near the
   * team.
   */
  standings?: Standing[];
  /**
   * Games and matches. On mobile, a match page (`chiefs vs bills`) gives only that game and no
   * `title`, and gives the standings of the two teams in `standings` when Google shows them.
   */
  games?: Game[];
  /**
   * Squad tab of a team page: one table for each position group. Google serves the selected group
   * only. Each row is a player with `name`, `number` (the jersey number as written) and
   * `description`.
   */
  squad?: Squad[];
  /**
   * Stat leaders tab of a league: one table for each stat. Each row has `rank`, `name`, `team` and
   * `values`.
   */
  leaders?: Leader[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsResultsSchema: Schema<SportsResults> = s.object<SportsResults>(
  {
    title: s.optional(s.string()),
    subtitle: s.optional(s.string()),
    season: s.optional(s.string()),
    standings: s.optional(s.array(s.lazy(() => standingSchema))),
    games: s.optional(s.array(s.lazy(() => gameSchema))),
    squad: s.optional(s.array(s.lazy(() => squadSchema))),
    leaders: s.optional(s.array(s.lazy(() => leaderSchema))),
  },
  { additionalProperties: s.json() },
);
