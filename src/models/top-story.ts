import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TopStory = {
  /** Position within the block (1-indexed) */
  position: number;
  /** Headline of the article as shown */
  title: string;
  /**
   * URL of the article, or the `google.com/goto` URL of `redirectLink` when the link is not
   * resolved yet
   */
  link: string;
  /** Publisher as shown ("BBC", "Reuters") */
  source: string;
  /**
   * Google's relative-time text as shown ("3 hours ago", "1 day ago"). Not normalized to a
   * timestamp.
   */
  date: string;
  /**
   * URL of the article image. Present only when Google gives the image as a URL: the page inlines
   * some images as data, and those are not returned.
   */
  thumbnail?: string;
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect. `link` holds the destination
   * cloro resolved it to, or this `google.com/goto` URL when the link is not resolved yet. In that
   * case, resolve this value with `POST /v1/monitor/google/goto`.
   */
  redirectLink?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topStorySchema: Schema<TopStory> = s.object<TopStory>(
  {
    position: s.float64(),
    title: s.string(),
    link: s.string(),
    source: s.string(),
    date: s.string(),
    thumbnail: s.optional(s.string()),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
