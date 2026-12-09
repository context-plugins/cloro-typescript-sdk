import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Detail = {
  /** The line's label, without the colon */
  label: string;
  /** The rest of the line */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailSchema: Schema<Detail> = s.object<Detail>(
  {
    label: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
