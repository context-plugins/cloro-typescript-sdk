import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnSchema, type Column } from "./column.js";
import { rowSchema, type Row } from "./row.js";

export type Standing = {
  /**
   * Heading of the table: a division, a group or a conference when the block has several tables, or
   * the selected tab when the block shows one table for each tab (a conference, drivers or
   * constructors, singles)
   */
  group?: string;
  /**
   * Stat columns, in page order. No markup tells which stat a column holds, and the column order
   * changes by sport and league, so the columns keep the labels that Google shows.
   */
  columns: Column[];
  /** One row for each team, driver or player */
  rows: Row[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standingSchema: Schema<Standing> = s.object<Standing>(
  {
    group: s.optional(s.string()),
    columns: s.array(s.lazy(() => columnSchema)),
    rows: s.array(s.lazy(() => rowSchema)),
  },
  { additionalProperties: s.json() },
);
