import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ad4Schema, type Ad4 } from "./ad4.js";
import { citationPill5Schema, type CitationPill5 } from "./citation-pill5.js";
import {
  googleInlineProductInternalSchema,
  googleInlineProductSchema,
  type GoogleInlineProduct,
} from "./google-inline-product.js";
import {
  googleMapPlaceInternalSchema,
  googleMapPlaceSchema,
  type GoogleMapPlace,
} from "./google-map-place.js";
import { googlePlaceInternalSchema, googlePlaceSchema, type GooglePlace } from "./google-place.js";
import { relatedLinkSchema, type RelatedLink } from "./related-link.js";
import { source6Schema, type Source6 } from "./source6.js";
import { video1InternalSchema, video1Schema, type Video1 } from "./video1.js";

/**
 * Google AI Overview data (if requested). Omitted when Google shows no AI Overview for the query.
 */
export type Aioverview11 = {
  /** Sources referenced in the AI Overview */
  sources?: Source6[];
  /**
   * Inline citation pills extracted from the AI Overview answer. Each entry is one (pill, source)
   * pair: when a pill cites N sources (Google's `[Label +N]` chips), the array contains N entries
   * sharing the same `citationPillId` but carrying per-source `label`, `url`, and `domain`. Group
   * by `citationPillId` to recover the pill-level structure. Omitted from `result.aioverview` when
   * the answer carries no pills.
   */
  citationPills?: CitationPill5[];
  /**
   * A citation chip's "View related links" flyout items — URLs Google groups under the chip that
   * are NOT in the `sources` rail (for example a Google Shopping comparison link). Each entry
   * shares the `citationPillId` of its chip so it can be grouped with that chip's `citationPills`,
   * but carries no `position` (a related link is absent from `sources`). Related links also render
   * inline in `markdown`, so `markdown` may contain more URLs than `sources` / `citationPills` —
   * the extras are accounted for here. Omitted from `result.aioverview` when no chip carries
   * related links.
   */
  relatedLinks?: RelatedLink[];
  /** AI Overview text content */
  text?: string;
  /** AI Overview content formatted as markdown (if requested) */
  markdown?: string;
  /** Video content included in the AI Overview */
  videos?: Video1[];
  /** Place cards in the AI Overview answer. Omitted when the answer has none. */
  places?: GooglePlace[];
  /** The place cards that Google geo-tagged, with coordinates. Omitted when the answer has none. */
  map?: GoogleMapPlace[];
  /** Product cards in the AI Overview answer. Omitted when the answer has none. */
  inlineProducts?: GoogleInlineProduct[];
  /** Sponsored ads injected by Google inside the AI Overview */
  ads?: Ad4[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const aioverview11Properties: s.Shape<Aioverview11> = {
  sources: s.optional(s.array(s.lazy(() => source6Schema))),
  citationPills: s.optional(s.array(s.lazy(() => citationPill5Schema))),
  relatedLinks: s.optional(s.array(s.lazy(() => relatedLinkSchema))),
  text: s.optional(s.string()),
  markdown: s.optional(s.string()),
  videos: s.optional(s.array(s.lazy(() => video1InternalSchema))),
  places: s.optional(s.array(s.lazy(() => googlePlaceInternalSchema))),
  map: s.optional(s.array(s.lazy(() => googleMapPlaceInternalSchema))),
  inlineProducts: s.optional(s.array(s.lazy(() => googleInlineProductInternalSchema))),
  ads: s.optional(s.array(s.lazy(() => ad4Schema))),
};

export const aioverview11InternalSchema: Schema<Aioverview11> = s.object<Aioverview11>(
  aioverview11Properties,
  { additionalProperties: s.json() },
);

export const aioverview11Schema: Schema<Aioverview11> = s.lazySchema(() =>
  s.object<Aioverview11>(
    {
      ...aioverview11Properties,
      videos: s.optional(s.array(s.lazy(() => video1Schema))),
      places: s.optional(s.array(s.lazy(() => googlePlaceSchema))),
      map: s.optional(s.array(s.lazy(() => googleMapPlaceSchema))),
      inlineProducts: s.optional(s.array(s.lazy(() => googleInlineProductSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
