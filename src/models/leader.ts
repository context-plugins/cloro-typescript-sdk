import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnSchema, type Column } from "./column.js";
import { row2Schema, type Row2 } from "./row2.js";

export type Leader = {
  /** Stat of the table */
  group?: string;
  /**
   * Stat columns, in page order. No markup tells which stat a column holds, and the column order
   * changes by sport and league, so the columns keep the labels that Google shows.
   */
  columns: Column[];
  /** One row for each leader */
  rows: Row2[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const leaderSchema: Schema<Leader> = s.object<Leader>(
  {
    group: s.optional(s.string()),
    columns: s.array(s.lazy(() => columnSchema)),
    rows: s.array(s.lazy(() => row2Schema)),
  },
  { additionalProperties: s.json() },
);
