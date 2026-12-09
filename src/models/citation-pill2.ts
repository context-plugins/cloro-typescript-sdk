import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CitationPill2 = {
  /** Title of the cited source, the same as its `label` in `sources` */
  label: string;
  /** 1-based ordinal that all entries from the same chip share */
  citationPillId: number;
  /** Direct URL of the cited source */
  url: string;
  /** Host extracted from `url`, for grouping and display */
  domain: string;
  /** 1-based position of this source in the sibling `sources` array */
  position: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citationPill2Schema: Schema<CitationPill2> = s.object<CitationPill2>(
  {
    label: s.string(),
    citationPillId: s.int(),
    url: s.string(),
    domain: s.string(),
    position: s.int(),
  },
  { additionalProperties: s.json() },
);
