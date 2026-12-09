import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { item4Schema, type Item4 } from "./item4.js";

export type DiscussionsAndForumsVariantJssvup = {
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

export const discussionsAndForumsVariantJssvupSchema: Schema<DiscussionsAndForumsVariantJssvup> =
  s.object<DiscussionsAndForumsVariantJssvup>(
    {
      items: s.array(s.lazy(() => item4Schema)),
    },
    { additionalProperties: s.json() },
  );
