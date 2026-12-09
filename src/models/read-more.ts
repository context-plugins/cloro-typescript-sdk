import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The "Read more" link that Google shows at the end of some snippets. Present only when the snippet
 * has the link.
 */
export type ReadMore = {
  /**
   * Destination of the link, usually the result's page with a `#:~:text=` fragment that points to
   * the quoted passage. Empty when the link is not resolved yet: pass `redirectLink` to `POST
   * /v1/monitor/google/goto`.
   */
  link?: string;
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect.
   */
  redirectLink?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const readMoreSchema: Schema<ReadMore> = s.object<ReadMore>(
  {
    link: s.optional(s.string()),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
