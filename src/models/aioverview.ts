import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { citationPill2Schema, type CitationPill2 } from "./citation-pill2.js";
import { source2Schema, type Source2 } from "./source2.js";

/**
 * The AI Overview, Bing's AI summary at the top of the results page, in the shape of the Google AI
 * Overview. Only when `include.aioverview` is set. Omitted when Bing shows no AI summary for the
 * query.
 */
export type Aioverview = {
  /** AI Overview text, without the citation chips */
  text: string;
  /**
   * The references of the AI summary in Bing's order, then any other page that a citation chip
   * links
   */
  sources: Source2[];
  /**
   * Inline citation chips in the AI summary. Each entry is one (chip, source) pair: when a chip
   * cites N sources, the array has N entries with the same `citationPillId`. Group by
   * `citationPillId` to get the chips. Omitted when the summary has no chips.
   */
  citationPills?: CitationPill2[];
  /**
   * The AI Overview formatted as Markdown, with each chip replaced by links to its sources. Only
   * when `include.aioverview.markdown` is `true`
   */
  markdown?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aioverviewSchema: Schema<Aioverview> = s.object<Aioverview>(
  {
    text: s.string(),
    sources: s.array(s.lazy(() => source2Schema)),
    citationPills: s.optional(s.array(s.lazy(() => citationPill2Schema))),
    markdown: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
