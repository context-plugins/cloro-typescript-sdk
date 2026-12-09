import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Row2 = {
  /**
   * Position in the table. A tied position ("T3") gives `3`. Omitted when Google shows no position.
   */
  rank?: number;
  /** Player */
  name: string;
  /** Team of the leader */
  team?: string;
  /** Second text under the name of the leader, after the team, as written */
  number?: string;
  /**
   * One entry for each column, in the order of `columns`, as shown ("9", "-12", "7-2-1"). An empty
   * cell is `null`.
   */
  values: (string | null)[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const row2Schema: Schema<Row2> = s.object<Row2>(
  {
    rank: s.optional(s.float64()),
    name: s.string(),
    team: s.optional(s.string()),
    number: s.optional(s.string()),
    values: s.array(s.nullable(s.string())),
  },
  { additionalProperties: s.json() },
);
