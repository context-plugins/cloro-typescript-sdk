import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Cheapest fare on this site */
export type Cheapest1 = {
  /** Numeric fare */
  value: number;
  /** Currency symbol (`£`, `€`, `₹`) */
  currency: string;
  /** Fare text as shown */
  raw: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cheapest1Schema: Schema<Cheapest1> = s.object<Cheapest1>(
  {
    value: s.float64(),
    currency: s.string(),
    raw: s.string(),
  },
  { additionalProperties: s.json() },
);
