import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceWithRequiredValueSchema, type PriceWithRequiredValue } from "./price-with-required-value.js";

export type Website = {
  /** Operator */
  operator?: string;
  price?: PriceWithRequiredValue;
  /** Duration of that trip as shown */
  duration?: string;
  /** Changes of that trip as shown */
  changes?: string;
  /** Google's link to the site of the operator */
  link?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const websiteSchema: Schema<Website> = s.object<Website>(
  {
    operator: s.optional(s.string()),
    price: s.optional(s.lazy(() => priceWithRequiredValueSchema)),
    duration: s.optional(s.string()),
    changes: s.optional(s.string()),
    link: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
