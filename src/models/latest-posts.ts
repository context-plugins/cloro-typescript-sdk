import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postSchema, type Post } from "./post.js";

/**
 * Posts of Google's "Latest posts from …" block: the recent posts of the social accounts of a
 * person, a team or an organization. Every post the page holds is returned. The field is omitted
 * from `result` when the SERP has no Latest posts block.
 */
export type LatestPosts = {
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

export const latestPostsSchema: Schema<LatestPosts> = s.object<LatestPosts>(
  {
    title: s.optional(s.string()),
    expanded: s.boolean(),
    posts: s.array(s.lazy(() => postSchema)),
  },
  { additionalProperties: s.json() },
);
