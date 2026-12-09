import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The web answer (a passage, a list or a table from a website) that Google shows when the user
 * expands the facet. Present only when Google sends it with the page. Most answers are not
 * returned, because Google loads them only when the user expands the facet.
 */
export type Answer1 = {
  /** Title of the source page */
  title: string;
  /** URL of the source page */
  link: string;
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect. The sibling link field holds
   * the destination cloro resolved it to, or is empty, missing or a `google.com/goto` URL when the
   * link is not resolved yet. In that case, resolve this value with `POST /v1/monitor/google/goto`.
   */
  redirectLink?: string;
  /** The source's URL as Google shows it */
  displayedLink?: string;
  /** A short answer, or the title of a list or table */
  heading?: string;
  /** The passage */
  snippet?: string;
  /** The items, when the answer is a list */
  list?: string[];
  /** The rows, header row first, when the answer is a table */
  table?: string[][];
  /** The date Google shows for the source, as shown */
  date?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const answer1Schema: Schema<Answer1> = s.object<Answer1>(
  {
    title: s.string(),
    link: s.string(),
    redirectLink: s.optional(s.string()),
    displayedLink: s.optional(s.string()),
    heading: s.optional(s.string()),
    snippet: s.optional(s.string()),
    list: s.optional(s.array(s.string())),
    table: s.optional(s.array(s.array(s.string()))),
    date: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
