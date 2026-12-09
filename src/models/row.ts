import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Row = {
  /**
   * Position in the table. A tied position ("T3") gives `3`. Omitted when Google shows no position.
   */
  rank?: number;
  /** Team, driver or player */
  name: string;
  /** Team shown under the name of a driver */
  team?: string;
  /** Car number of a driver, as written ("#12", "n.1") */
  number?: string;
  /**
   * One entry for each column, in the order of `columns`, as shown ("9", "-12", "7-2-1"). An empty
   * cell is `null`.
   */
  values: (string | null)[];
  /** Labels of Google for the last results, in page order ("W", "Win") */
  form?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rowSchema: Schema<Row> = s.object<Row>(
  {
    rank: s.optional(s.float64()),
    name: s.string(),
    team: s.optional(s.string()),
    number: s.optional(s.string()),
    values: s.array(s.nullable(s.string())),
    form: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
