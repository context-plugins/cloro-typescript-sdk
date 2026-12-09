import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganicResult = {
  /** Position in search results (1-indexed) */
  position: number;
  /** Title of the search result */
  title: string;
  /** URL of the search result, not Bing's click-tracking URL */
  link: string;
  /** URL as Bing displays it in the results */
  displayedLink: string;
  /** Text snippet under the result, without the date */
  snippet: string;
  /** Date that Bing shows before the snippet. Omitted when Bing shows none. */
  date?: string;
  /** Results page of this result. Always 1 */
  page: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organicResultSchema: Schema<OrganicResult> = s.object<OrganicResult>(
  {
    position: s.float64(),
    title: s.string(),
    link: s.string(),
    displayedLink: s.string(),
    snippet: s.string(),
    date: s.optional(s.string()),
    page: s.float64(),
  },
  { additionalProperties: s.json() },
);
