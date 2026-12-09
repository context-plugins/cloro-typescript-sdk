import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { item4Schema, type Item4 } from "./item4.js";

/**
 * Threads from Google's "Discussions and forums" block (Reddit, Quora, Facebook groups and other
 * forums). The field is omitted from `result` when the SERP has no Discussions and forums block.
 */
export type DiscussionsAndForums = {
  /**
   * The threads, in page order. Each thread has the answers Google shows when the thread is opened,
   * for open and closed threads. Google opens only the first thread. The block's "See more" link is
   * not followed. A post that Google also cites in the "What people are saying" block is in both
   * `peopleAreSaying` and `discussionsAndForums`.
   */
  items: Item4[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const discussionsAndForumsSchema: Schema<DiscussionsAndForums> = s.object<DiscussionsAndForums>(
  {
    items: s.array(s.lazy(() => item4Schema)),
  },
  { additionalProperties: s.json() },
);
