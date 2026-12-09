import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postSchema, type Post } from "./post.js";

export type LatestPostsVariantYhkgts = {
  /** Heading of the block as shown ("Latest posts from Barack Obama"), when it has one */
  title?: string;
  /**
   * `true` if the block is open on the page. `false` when it is in a closed section that the user
   * opens with a tap.
   */
  expanded: boolean;
  /** The posts, in page order */
  posts: Post[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const latestPostsVariantYhkgtsSchema: Schema<LatestPostsVariantYhkgts> =
  s.object<LatestPostsVariantYhkgts>(
    {
      title: s.optional(s.string()),
      expanded: s.boolean(),
      posts: s.array(s.lazy(() => postSchema)),
    },
    { additionalProperties: s.json() },
  );
