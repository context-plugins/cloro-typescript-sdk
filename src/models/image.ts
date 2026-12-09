import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Image = {
  /** Image file URL */
  url: string;
  /** Thumbnail URL */
  thumbnail?: string;
  /** Title of the page the image comes from. Absent when `link` is absent */
  title?: string;
  /** Site name, or the photo credit for a licensed stock image */
  source?: string;
  /** URL of the page the image comes from. Absent for licensed stock images, which have no page */
  link?: string;
  /** Caption Gemini writes for the image */
  caption?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const imageProperties: s.Shape<Image> = {
  url: s.string(),
  thumbnail: s.optional(s.string()),
  title: s.optional(s.string()),
  source: s.optional(s.string()),
  link: s.optional(s.string()),
  caption: s.optional(s.string()),
};

export const imageInternalSchema: Schema<Image> = s.object<Image>(imageProperties, {
  additionalProperties: s.json(),
});

export const imageSchema: Schema<Image> = s.lazySchema(() =>
  s.object<Image>(
    {
      ...imageProperties,
      url: s.string().check(s.url()),
      thumbnail: s.optional(s.string().check(s.url())),
      link: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
