import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Video = {
  /** Video title */
  title: string;
  /** Watch URL */
  link: string;
  /** Hosting platform */
  platform?: string;
  /** Channel or uploader name */
  channel?: string;
  /** Duration label as Gemini shows it */
  duration?: string;
  /** Thumbnail URL */
  thumbnail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const videoProperties: s.Shape<Video> = {
  title: s.string(),
  link: s.string(),
  platform: s.optional(s.string()),
  channel: s.optional(s.string()),
  duration: s.optional(s.string()),
  thumbnail: s.optional(s.string()),
};

export const videoInternalSchema: Schema<Video> = s.object<Video>(videoProperties, {
  additionalProperties: s.json(),
});

export const videoSchema: Schema<Video> = s.lazySchema(() =>
  s.object<Video>(
    {
      ...videoProperties,
      link: s.string().check(s.url()),
      thumbnail: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
