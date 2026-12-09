import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Image2 = {
  /** Position within the block (1-indexed) */
  position: number;
  /** Title of the image as shown */
  title: string;
  /** URL of the page that shows the image, not the image file */
  link: string;
  /** Name of the site as shown */
  source?: string;
  /** URL of Google's thumbnail of the image */
  thumbnail?: string;
  /**
   * Google's `/goto` redirect for this link, in the absolute form `POST /v1/monitor/google/goto`
   * accepts. Present only when Google served the link as a redirect. The sibling link field holds
   * the destination cloro resolved it to, or is empty, missing or a `google.com/goto` URL when the
   * link is not resolved yet. In that case, resolve this value with `POST /v1/monitor/google/goto`.
   */
  redirectLink?: string;
  /** `true` if the page shows the tile without a click */
  expanded: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const image2Schema: Schema<Image2> = s.object<Image2>(
  {
    position: s.float64(),
    title: s.string(),
    link: s.string(),
    source: s.optional(s.string()),
    thumbnail: s.optional(s.string()),
    redirectLink: s.optional(s.string()),
    expanded: s.boolean(),
  },
  { additionalProperties: s.json() },
);
