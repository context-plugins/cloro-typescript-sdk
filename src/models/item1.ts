import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyMomentSchema, type KeyMoment } from "./key-moment.js";

export type Item1 = {
  /** Position within the carousel (1-indexed) */
  position: number;
  /** Title of the video as shown */
  title: string;
  /** URL of the video */
  link: string;
  /** Site that hosts the video, as shown ("YouTube", or the site's name) */
  platform?: string;
  /** Channel or uploader, as shown. Absent when the card shows only the site. */
  channel?: string;
  /** Upload date, as shown */
  date?: string;
  /** Length of the video, as shown */
  duration?: string;
  /** The chapters of the video */
  keyMoments?: KeyMoment[];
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

export const item1Schema: Schema<Item1> = s.object<Item1>(
  {
    position: s.float64(),
    title: s.string(),
    link: s.string(),
    platform: s.optional(s.string()),
    channel: s.optional(s.string()),
    date: s.optional(s.string()),
    duration: s.optional(s.string()),
    keyMoments: s.optional(s.array(s.lazy(() => keyMomentSchema))),
    redirectLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
