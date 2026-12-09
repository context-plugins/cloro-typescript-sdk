import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { answerSchema, type Answer } from "./answer.js";

export type Item4 = {
  /** Position within the block (1-indexed) */
  position: number;
  /** Title of the thread as shown */
  title: string;
  /** URL of the thread */
  link: string;
  /** Site of the thread as shown (e.g. "Reddit", "Quora", "Facebook") */
  source?: string;
  /**
   * The line under the source, as shown, in page order. It usually holds the community, the number
   * of comments or answers and the date. Google leaves out each item it has no value for, and the
   * page does not label the items, so the place of an item in the list does not tell what it is
   * (e.g. `["30+ answers", "2 years ago"]`, `["2 months ago"]`). The items keep the language and
   * format of the SERP (e.g. "3y" on mobile).
   */
  extensions?: string[];
  /** Whether the page shows the thread open */
  expanded: boolean;
  /**
   * What Google shows when the thread is opened, in page order: the top answers of the thread, or,
   * when Google has none to show, one excerpt of the thread. Google cuts long text with "...".
   */
  answers?: Answer[];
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

export const item4Schema: Schema<Item4> = s.object<Item4>(
  {
    position: s.float64(),
    title: s.string(),
    link: s.string(),
    source: s.optional(s.string()),
    extensions: s.optional(s.array(s.string())),
    expanded: s.boolean(),
    answers: s.optional(s.array(s.lazy(() => answerSchema))),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
