import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Fare, or the low end of a fare range. Omitted when the page shows no fare ("--"). */
export type Price9 = {
  /** Numeric fare */
  value: number;
  /** Currency symbol (`£`, `€`, `₹`) */
  currency: string;
  /** Fare text as shown */
  raw: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const price9Schema: Schema<Price9> = s.object<Price9>(
  {
    value: s.float64(),
    currency: s.string(),
    raw: s.string(),
  },
  { additionalProperties: s.json() },
);
