import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adSchema, type Ad } from "./ad.js";
import { citationPillSchema, type CitationPill } from "./citation-pill.js";
import { placeSchema, type Place } from "./place.js";
import { sourceSchema, type Source } from "./source.js";

export type ResultBingAiModeMonitorResponse = {
  /** Bing AI Mode's answer as plain text, without citation chips */
  text: string;
  /**
   * Sources for the answer: first the pages Bing read, then any other page that a citation chip
   * links. Empty when the answer has no sources.
   */
  sources: Source[];
  /**
   * Inline citation chips in the answer. Each entry is one (chip, source) pair: when a chip cites N
   * sources, the array has N entries with the same `citationPillId`. Group by `citationPillId` to
   * get the chips. Empty when the answer has no chips.
   */
  citationPills: CitationPill[];
  /**
   * Businesses that Bing writes from its own place data for a local prompt, in answer order.
   * Omitted when the answer has no places.
   */
  places?: Place[];
  /**
   * The sponsored products and text ads that Bing shows above the answer: first the product cards
   * of the carousel, then the text ads. Only when `include.ads` is `true`. Omitted when Bing shows
   * no ads for the prompt.
   */
  ads?: Ad[];
  /**
   * The answer formatted in Markdown, with citations as links (included when include.markdown is
   * true)
   */
  markdown?: string;
  /** A URL to the full HTML of the page that Bing rendered (included when include.html is true). */
  html?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resultBingAiModeMonitorResponseProperties: s.Shape<ResultBingAiModeMonitorResponse> = {
  text: s.string(),
  sources: s.array(s.lazy(() => sourceSchema)),
  citationPills: s.array(s.lazy(() => citationPillSchema)),
  places: s.optional(s.array(s.lazy(() => placeSchema))),
  ads: s.optional(s.array(s.lazy(() => adSchema))),
  markdown: s.optional(s.string()),
  html: s.optional(s.string()),
};

export const resultBingAiModeMonitorResponseInternalSchema: Schema<ResultBingAiModeMonitorResponse> =
  s.object<ResultBingAiModeMonitorResponse>(resultBingAiModeMonitorResponseProperties, {
    additionalProperties: s.json(),
  });

export const resultBingAiModeMonitorResponseSchema: Schema<ResultBingAiModeMonitorResponse> = s.lazySchema(
  () =>
    s.object<ResultBingAiModeMonitorResponse>(
      {
        ...resultBingAiModeMonitorResponseProperties,
        html: s.optional(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
);
