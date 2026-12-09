import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Post = {
  /** Position within the block (1-indexed) */
  position: number;
  /**
   * Platform of the post as shown ("Instagram", "X", "YouTube"). Empty when the card shows no
   * account line.
   */
  platform: string;
  /** Text of the post as shown. Empty for a post with only an image or a video. */
  text: string;
  /** URL of the post */
  link: string;
  /**
   * Date of the post as shown ("8 hours ago", "Apr 20, 2026"). Empty when the card shows no date.
   */
  date: string;
  /** Account that posted it, as shown */
  handle?: string;
  /** Count shown before the date ("60+ likes", "3.4K+ views") */
  engagement?: string;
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

export const postSchema: Schema<Post> = s.object<Post>(
  {
    position: s.float64(),
    platform: s.string(),
    text: s.string(),
    link: s.string(),
    date: s.string(),
    handle: s.optional(s.string()),
    engagement: s.optional(s.string()),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
