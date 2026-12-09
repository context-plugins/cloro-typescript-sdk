import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adsVariantUmjdrgInternalSchema,
  adsVariantUmjdrgSchema,
  type AdsVariantUmjdrg,
} from "./ads-variant-umjdrg.js";
import { citationPill6Schema, type CitationPill6 } from "./citation-pill6.js";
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
import { shoppingCard3InternalSchema, shoppingCard3Schema, type ShoppingCard3 } from "./shopping-card3.js";
import { source8Schema, type Source8 } from "./source8.js";
import { videos1InternalSchema, videos1Schema, type Videos1 } from "./videos1.js";

export type ResultAiModeMonitorResponse = {
  /** AI Mode's response text */
  text?: string;
  /** A URL to the full HTML of the response. */
  html?: string;
  /** Array of sources referenced in the response */
  sources?: Source8[];
  /**
   * Inline citation pills extracted from the AI Mode answer. Each entry is one (pill, source) pair:
   * when a pill cites N sources (Google's `[Label +N]` chips), the array contains N entries sharing
   * the same `citationPillId` but carrying per-source `label`, `url`, and `domain`. Group by
   * `citationPillId` to recover the pill-level structure. Omitted from `result` when the answer
   * carries no pills.
   */
  citationPills?: CitationPill6[];
  /**
   * AI Mode's response formatted in Markdown (included when include.markdown is true). Converted
   * from Google's live page, so element order can shift as Google updates its markup.
   */
  markdown?: string;
  /** Inline place cards extracted from the response */
  places?: GooglePlace[];
  /** Shopping product information extracted from the response */
  shoppingCards?: ShoppingCard3[];
  ads?: AdsVariantUmjdrg;
  /** Inline product cards found within the AI response text */
  inlineProducts?: GoogleInlineProduct[];
  /** Inline video cards embedded in the AI response (currently YouTube) */
  videos?: Videos1[];
  /** GPS-enriched location data extracted from the response */
  map?: GoogleMapPlace[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resultAiModeMonitorResponseProperties: s.Shape<ResultAiModeMonitorResponse> = {
  text: s.optional(s.string()),
  html: s.optional(s.string()),
  sources: s.optional(s.array(s.lazy(() => source8Schema))),
  citationPills: s.optional(s.array(s.lazy(() => citationPill6Schema))),
  markdown: s.optional(s.string()),
  places: s.optional(s.array(s.lazy(() => googlePlaceInternalSchema))),
  shoppingCards: s.optional(s.array(s.lazy(() => shoppingCard3InternalSchema))),
  ads: s.optional(s.lazy(() => adsVariantUmjdrgInternalSchema)),
  inlineProducts: s.optional(s.array(s.lazy(() => googleInlineProductInternalSchema))),
  videos: s.optional(s.array(s.lazy(() => videos1InternalSchema))),
  map: s.optional(s.array(s.lazy(() => googleMapPlaceInternalSchema))),
};

export const resultAiModeMonitorResponseInternalSchema: Schema<ResultAiModeMonitorResponse> =
  s.object<ResultAiModeMonitorResponse>(resultAiModeMonitorResponseProperties, {
    additionalProperties: s.json(),
  });

export const resultAiModeMonitorResponseSchema: Schema<ResultAiModeMonitorResponse> = s.lazySchema(() =>
  s.object<ResultAiModeMonitorResponse>(
    {
      ...resultAiModeMonitorResponseProperties,
      html: s.optional(s.string().check(s.url())),
      places: s.optional(s.array(s.lazy(() => googlePlaceSchema))),
      shoppingCards: s.optional(s.array(s.lazy(() => shoppingCard3Schema))),
      ads: s.optional(s.lazy(() => adsVariantUmjdrgSchema)),
      inlineProducts: s.optional(s.array(s.lazy(() => googleInlineProductSchema))),
      videos: s.optional(s.array(s.lazy(() => videos1Schema))),
      map: s.optional(s.array(s.lazy(() => googleMapPlaceSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
