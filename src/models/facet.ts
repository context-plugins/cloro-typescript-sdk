import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { answerFacetSchema, type AnswerFacet } from "./answer-facet.js";

export type Facet = {
  /** The facet's label, as shown */
  label: string;
  /**
   * The line under the label, as shown. Usually a question, sometimes a phrase or a list (e.g.
   * "Leatherback sea turtle, +9 more"). Absent when Google shows none.
   */
  question?: string;
  /** The Google search for the question, as Google links it. Absent when Google links none. */
  searchLink?: string;
  answer?: AnswerFacet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const facetSchema: Schema<Facet> = s.object<Facet>(
  {
    label: s.string(),
    question: s.optional(s.string()),
    searchLink: s.optional(s.string()),
    answer: s.optional(s.lazy(() => answerFacetSchema)),
  },
  { additionalProperties: s.json() },
);
