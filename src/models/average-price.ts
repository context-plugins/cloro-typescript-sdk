import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Average price in the area */
export type AveragePrice = {
  /** Numeric price. Omitted when the number does not parse. */
  value?: number;
  /** Currency symbol (`$`, `€`, `kr`). Omitted when the text has no currency. */
  currency?: string;
  /** Price text as shown */
  raw: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const averagePriceSchema: Schema<AveragePrice> = s.object<AveragePrice>(
  {
    value: s.optional(s.float64()),
    currency: s.optional(s.string()),
    raw: s.string(),
  },
  { additionalProperties: s.json() },
);
