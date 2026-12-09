import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Column = {
  /** Column header as shown */
  label: string;
  /** Full name of the column, when Google gives one */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnSchema: Schema<Column> = s.object<Column>(
  {
    label: s.string(),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
