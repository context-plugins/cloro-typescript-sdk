import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { source5Schema, type Source5 } from "./source5.js";
import { type4Schema, type Type4 } from "./type4.js";

export type PeopleAlsoAsk = {
  /** The question text */
  question?: string;
  type?: Type4;
  /** Answer snippet (for LINK type) */
  snippet?: string;
  /** Result title (for LINK type) */
  title?: string;
  /** Result URL (for LINK type) */
  link?: string;
  /** AI Overview markdown content (for AIOVERVIEW type, when include.paaAioverview is true) */
  markdown?: string;
  /** Cited sources (for AIOVERVIEW type, when include.paaAioverview is true) */
  sources?: Source5[];
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect. The sibling link field holds
   * the destination cloro resolved it to, or is empty, missing or a `google.com/goto` URL when the
   * link is not resolved yet. In that case, resolve this value with `POST /v1/monitor/google/goto`.
   */
  redirectLink?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const peopleAlsoAskSchema: Schema<PeopleAlsoAsk> = s.object<PeopleAlsoAsk>(
  {
    question: s.optional(s.string()),
    type: s.optional(s.lazy(() => type4Schema)),
    snippet: s.optional(s.string()),
    title: s.optional(s.string()),
    link: s.optional(s.string()),
    markdown: s.optional(s.string()),
    sources: s.optional(s.array(s.lazy(() => source5Schema))),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
