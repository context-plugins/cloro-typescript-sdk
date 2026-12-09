import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ad1InternalSchema, ad1Schema, type Ad1 } from "./ad1.js";
import { citationPill1InternalSchema, citationPill1Schema, type CitationPill1 } from "./citation-pill1.js";
import { entitySchema, type Entity } from "./entity.js";
import { inlineProductSchema, type InlineProduct } from "./inline-product.js";
import { mapInternalSchema, mapSchema, type Map } from "./map.js";
import { mapsSidebarSchema, type MapsSidebar } from "./maps-sidebar.js";
import { rawResponseSchema, type RawResponse } from "./raw-response.js";
import { shoppingCardSchema, type ShoppingCard } from "./shopping-card.js";
import { source1Schema, type Source1 } from "./source1.js";

/** ChatGPT's response to one prompt */
export type ChatGptResult = {
  /** ChatGPT's response text */
  text?: string;
  /**
   * Array of sources referenced in the response. Returns empty array when no sources are available.
   */
  sources?: Source1[];
  /** A URL to the full HTML of the response (included when include.html is true) */
  html?: string;
  /** ChatGPT's response formatted in Markdown (included when include.markdown is true) */
  markdown?: string;
  /**
   * Array of streaming events returned by ChatGPT (included when include.rawResponse is true). With
   * `include.shopping` on as well, it includes the `product_update` events fetched for each inline
   * product and shopping-card product.
   */
  rawResponse?: RawResponse[];
  /**
   * Array of query fan-out ChatGPT used to generate the response (included when
   * include.searchQueries is true)
   */
  searchQueries?: string[];
  /**
   * Queries ChatGPT sent to its maps tool to build the `map` entries, deduplicated in first-seen
   * order (included when include.searchQueries is true). Distinct from `searchQueries`, the
   * web-search fan-out. Empty on responses served through OpenAI's mobile-web format; see `legacy`.
   */
  mapSearchQueries?: string[];
  /**
   * The ChatGPT model used to generate the response. `null` on responses served through OpenAI's
   * mobile-web format.
   */
  model?: string | null;
  /**
   * Array of shopping/product cards extracted from the response. The field is omitted entirely from
   * `result` when `include.shopping` is `false` or unset — clients should treat it as optional
   * rather than expecting an empty array.
   */
  shoppingCards?: ShoppingCard[];
  /**
   * Array of inline products with pricing and offers. The field is omitted entirely from `result`
   * when `include.shopping` is `false` or unset — clients should treat it as optional rather than
   * expecting an empty array.
   */
  inlineProducts?: InlineProduct[];
  /** Array of entities extracted from the response (when available) */
  entities?: Entity[];
  /**
   * Array of business/place map entries extracted from the response (when available). Items come
   * from ChatGPT's enriched providers (Yelp, Google Business) and use camelCase field names. The
   * full field set is documented at /api-reference/endpoint/chatgpt/map; only the most commonly
   * populated fields are listed here.
   */
  map?: Map[];
  /**
   * One place profile per map entry: the text ChatGPT shows when a place card is opened. Included
   * when both `include.maps` and `legacy` are true. A profile that could not be fetched is left
   * out, so the array can be shorter than `map`.
   */
  mapsSidebars?: MapsSidebar[];
  /**
   * Array of inline citation pills extracted from the response. These are citations that appear
   * inline within the text. Each entry is one (pill, source) pair; group by `citationPillId` to
   * recover pill-level structure. An empty array when the answer has no pills.
   */
  citationPills?: CitationPill1[];
  /**
   * Array of ads served in the ChatGPT response (included when include.ads is true). OpenAI serves
   * candidate ads but the interface renders at most one; use `rendered` to identify which were
   * actually shown.
   */
  ads?: Ad1[];
  followUpForm?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const chatGptResultProperties: s.Shape<ChatGptResult> = {
  text: s.optional(s.string()),
  sources: s.optional(s.array(s.lazy(() => source1Schema))),
  html: s.optional(s.string()),
  markdown: s.optional(s.string()),
  rawResponse: s.optional(s.array(s.lazy(() => rawResponseSchema))),
  searchQueries: s.optional(s.array(s.string())),
  mapSearchQueries: s.optional(s.array(s.string())),
  model: s.optionalNullable(s.string()),
  shoppingCards: s.optional(s.array(s.lazy(() => shoppingCardSchema))),
  inlineProducts: s.optional(s.array(s.lazy(() => inlineProductSchema))),
  entities: s.optional(s.array(s.lazy(() => entitySchema))),
  map: s.optional(s.array(s.lazy(() => mapInternalSchema))),
  mapsSidebars: s.optional(s.array(s.lazy(() => mapsSidebarSchema))),
  citationPills: s.optional(s.array(s.lazy(() => citationPill1InternalSchema))),
  ads: s.optional(s.array(s.lazy(() => ad1InternalSchema))),
  followUpForm: s.optional(s.unknown()),
};

export const chatGptResultInternalSchema: Schema<ChatGptResult> = s.object<ChatGptResult>(
  chatGptResultProperties,
  { additionalProperties: s.json() },
);

export const chatGptResultSchema: Schema<ChatGptResult> = s.lazySchema(() =>
  s.object<ChatGptResult>(
    {
      ...chatGptResultProperties,
      html: s.optional(s.string().check(s.url())),
      map: s.optional(s.array(s.lazy(() => mapSchema))),
      citationPills: s.optional(s.array(s.lazy(() => citationPill1Schema))),
      ads: s.optional(s.array(s.lazy(() => ad1Schema))),
    },
    { additionalProperties: s.json() },
  ),
);
