import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Position = {
  x: number;
  y: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionSchema: Schema<Position> = s.object<Position>(
  {
    x: s.float64(),
    y: s.float64(),
  },
  { additionalProperties: s.json() },
);
