import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { facetSchema, type Facet } from "./facet.js";

export type ThingsToKnow1 = {
  /** The facets of the block, in order */
  facets: Facet[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingsToKnow1Schema: Schema<ThingsToKnow1> = s.object<ThingsToKnow1>(
  {
    facets: s.array(s.lazy(() => facetSchema)),
  },
  { additionalProperties: s.json() },
);
