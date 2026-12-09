import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { item2Schema, type Item2 } from "./item2.js";

/**
 * Cards of Google's "Short videos" carousel (YouTube Shorts, TikTok, Instagram and Facebook reels),
 * on desktop and mobile. Every card the page holds is returned. The field is omitted from `result`
 * when the SERP has no Short videos carousel.
 */
export type ShortVideos = {
  /** Heading of the carousel as shown ("Short videos", "Vidéos courtes"), when it has one */
  title?: string;
  /**
   * `true` if the carousel is open on the page. `false` when it is in a closed section that the
   * user opens with a tap.
   */
  expanded: boolean;
  /** The cards, in page order */
  items: Item2[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shortVideosSchema: Schema<ShortVideos> = s.object<ShortVideos>(
  {
    title: s.optional(s.string()),
    expanded: s.boolean(),
    items: s.array(s.lazy(() => item2Schema)),
  },
  { additionalProperties: s.json() },
);
