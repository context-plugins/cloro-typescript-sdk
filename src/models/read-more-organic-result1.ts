import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReadMoreOrganicResult1 = {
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

export const readMoreOrganicResult1Schema: Schema<ReadMoreOrganicResult1> = s.object<ReadMoreOrganicResult1>(
  {
    link: s.optional(s.string()),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
