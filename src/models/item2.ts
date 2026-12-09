import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Item2 = {
  /** Position within the carousel (1-indexed) */
  position: number;
  /** Title of the video as shown */
  title: string;
  /** URL of the video */
  link: string;
  /** Site that hosts the video as shown ("YouTube", "Instagram"), or the publisher's name */
  platform?: string;
  /** Account that posted the video, as shown */
  channel?: string;
  /** Length of the video as shown ("0:42") */
  duration?: string;
  /** URL of Google's thumbnail of the video */
  thumbnail?: string;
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

export const item2Schema: Schema<Item2> = s.object<Item2>(
  {
    position: s.float64(),
    title: s.string(),
    link: s.string(),
    platform: s.optional(s.string()),
    channel: s.optional(s.string()),
    duration: s.optional(s.string()),
    thumbnail: s.optional(s.string()),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
