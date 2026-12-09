import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cheapestVariantAnbtyqSchema, type CheapestVariantAnbtyq } from "./cheapest-variant-anbtyq.js";

/**
 * EU route unit: the booking site of the departure, with its own summary. The fastest trip and the
 * cheapest fare are different on each site.
 */
export type Supplier1 = {
  /** Booking site */
  name: string;
  /** `true` if this booking site is open on the page */
  expanded: boolean;
  /** Domain of the booking site */
  domain?: string;
  /** The "See more on …" page of the booking site */
  link?: string;
  /** Duration of the fastest trip on this site as shown */
  fastest?: string;
  cheapest?: CheapestVariantAnbtyq;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supplier1Schema: Schema<Supplier1> = s.object<Supplier1>(
  {
    name: s.string(),
    expanded: s.boolean(),
    domain: s.optional(s.string()),
    link: s.optional(s.string()),
    fastest: s.optional(s.string()),
    cheapest: s.optional(s.lazy(() => cheapestVariantAnbtyqSchema)),
  },
  { additionalProperties: s.json() },
);
