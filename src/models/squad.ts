import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { column1Schema, type Column1 } from "./column1.js";
import { row1Schema, type Row1 } from "./row1.js";

export type Squad = {
  /** Position group of the table */
  group?: string;
  /**
   * Stat columns, in page order. No markup tells which stat a column holds, and the column order
   * changes by sport and league, so the columns keep the labels that Google shows.
   */
  columns: Column1[];
  /** One row for each player */
  rows: Row1[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const squadSchema: Schema<Squad> = s.object<Squad>(
  {
    group: s.optional(s.string()),
    columns: s.array(s.lazy(() => column1Schema)),
    rows: s.array(s.lazy(() => row1Schema)),
  },
  { additionalProperties: s.json() },
);
