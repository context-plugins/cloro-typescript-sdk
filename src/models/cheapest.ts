import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Cheapest fare. On the EU route unit, this value is in each `supplier`. */
export type Cheapest = {
  /** Numeric fare */
  value: number;
  /** Currency symbol (`£`, `€`, `₹`) */
  currency: string;
  /** Fare text as shown */
  raw: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cheapestSchema: Schema<Cheapest> = s.object<Cheapest>(
  {
    value: s.float64(),
    currency: s.string(),
    raw: s.string(),
  },
  { additionalProperties: s.json() },
);
