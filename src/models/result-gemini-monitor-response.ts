import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { citationPill4Schema, type CitationPill4 } from "./citation-pill4.js";
import { imageInternalSchema, imageSchema, type Image } from "./image.js";
import { place1InternalSchema, place1Schema, type Place1 } from "./place1.js";
import { shoppingCard1InternalSchema, shoppingCard1Schema, type ShoppingCard1 } from "./shopping-card1.js";
import { source4Schema, type Source4 } from "./source4.js";
import { videoInternalSchema, videoSchema, type Video } from "./video.js";

export type ResultGeminiMonitorResponse = {
  /** Gemini's response text */
  text?: string;
  /** Gemini's response in Markdown format */
  markdown?: string;
  /** A URL to the full HTML of the response. Expires 24 hours after generation. */
  html?: string;
  /** Sources cited by Gemini */
  sources?: Source4[];
  /**
   * Inline citation pills extracted from the Gemini answer. Each entry is one (pill, source) pair:
   * when a chip cites N sources (Gemini's `+N` analog or section-summary chips), the array contains
   * N entries sharing the same `citationPillId` but with per-source `label`, `url`, and `domain`.
   * Group by `citationPillId` to recover the pill-level structure. `label` is always present on the
   * wire; it can be an empty string when the rail has no title for a source. Omitted from `result`
   * when the answer carries no pills.
   */
  citationPills?: CitationPill4[];
  /** Place cards returned for lodging and local answers */
  places?: Place1[];
  /**
   * Product cards Gemini shows on shopping answers, in display order. Field names follow AI Mode's
   * `shoppingCards`. Omitted from `result` when the answer carries no product cards.
   */
  shoppingCards?: ShoppingCard1[];
  /** Video cards Gemini shows in the answer (currently YouTube), in the order shown */
  videos?: Video[];
  /** Image cards Gemini shows in the answer, in the order shown */
  images?: Image[];
  /**
   * Raw upstream provider stream captured during the request. Each item is one chunk from the
   * provider's wire protocol (SSE event, batchexecute frame, etc.). Format is provider-specific,
   * undocumented, and may change without notice — use it for debugging or to access data not yet
   * surfaced in the structured fields above.
   */
  rawResponse?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resultGeminiMonitorResponseProperties: s.Shape<ResultGeminiMonitorResponse> = {
  text: s.optional(s.string()),
  markdown: s.optional(s.string()),
  html: s.optional(s.string()),
  sources: s.optional(s.array(s.lazy(() => source4Schema))),
  citationPills: s.optional(s.array(s.lazy(() => citationPill4Schema))),
  places: s.optional(s.array(s.lazy(() => place1InternalSchema))),
  shoppingCards: s.optional(s.array(s.lazy(() => shoppingCard1InternalSchema))),
  videos: s.optional(s.array(s.lazy(() => videoInternalSchema))),
  images: s.optional(s.array(s.lazy(() => imageInternalSchema))),
  rawResponse: s.optional(s.array(s.unknown())),
};

export const resultGeminiMonitorResponseInternalSchema: Schema<ResultGeminiMonitorResponse> =
  s.object<ResultGeminiMonitorResponse>(resultGeminiMonitorResponseProperties, {
    additionalProperties: s.json(),
  });

export const resultGeminiMonitorResponseSchema: Schema<ResultGeminiMonitorResponse> = s.lazySchema(() =>
  s.object<ResultGeminiMonitorResponse>(
    {
      ...resultGeminiMonitorResponseProperties,
      places: s.optional(s.array(s.lazy(() => place1Schema))),
      shoppingCards: s.optional(s.array(s.lazy(() => shoppingCard1Schema))),
      videos: s.optional(s.array(s.lazy(() => videoSchema))),
      images: s.optional(s.array(s.lazy(() => imageSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
