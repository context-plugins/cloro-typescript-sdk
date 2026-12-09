import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Row1 = {
  /** Player */
  name: string;
  /** Jersey number of the player, as written */
  number?: string;
  /**
   * The nationality of the player, or the position on North American rosters. Only squad rows have
   * this field.
   */
  description?: string;
  /**
   * One entry for each column, in the order of `columns`, as shown ("9", "-12", "7-2-1"). An empty
   * cell is `null`.
   */
  values: (string | null)[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const row1Schema: Schema<Row1> = s.object<Row1>(
  {
    name: s.string(),
    number: s.optional(s.string()),
    description: s.optional(s.string()),
    values: s.array(s.nullable(s.string())),
  },
  { additionalProperties: s.json() },
);
