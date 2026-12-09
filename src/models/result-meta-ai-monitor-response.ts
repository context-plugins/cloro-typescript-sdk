import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { citationPill3Schema, type CitationPill3 } from "./citation-pill3.js";
import { source3Schema, type Source3 } from "./source3.js";

export type ResultMetaAiMonitorResponse = {
  /** Meta AI's answer as plain text, without citation chips */
  text: string;
  /**
   * The web pages that Meta AI found for the answer, one entry per URL, in Meta's order. Empty when
   * the answer has no sources.
   */
  sources: Source3[];
  /**
   * Inline citation chips in the answer. Each entry is one (chip, source) pair: when a chip cites N
   * sources, the array has N entries with the same `citationPillId`. Group by `citationPillId` to
   * get the chips. Empty when the answer has no chips.
   */
  citationPills: CitationPill3[];
  /**
   * The answer formatted in Markdown, as Meta AI writes it, without citation chips (included when
   * include.markdown is true)
   */
  markdown?: string;
  /** A URL to the page that Meta AI drew for the answer (included when include.html is true). */
  html?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resultMetaAiMonitorResponseProperties: s.Shape<ResultMetaAiMonitorResponse> = {
  text: s.string(),
  sources: s.array(s.lazy(() => source3Schema)),
  citationPills: s.array(s.lazy(() => citationPill3Schema)),
  markdown: s.optional(s.string()),
  html: s.optional(s.string()),
};

export const resultMetaAiMonitorResponseInternalSchema: Schema<ResultMetaAiMonitorResponse> =
  s.object<ResultMetaAiMonitorResponse>(resultMetaAiMonitorResponseProperties, {
    additionalProperties: s.json(),
  });

export const resultMetaAiMonitorResponseSchema: Schema<ResultMetaAiMonitorResponse> = s.lazySchema(() =>
  s.object<ResultMetaAiMonitorResponse>(
    {
      ...resultMetaAiMonitorResponseProperties,
      html: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
