import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ad3InternalSchema, ad3Schema, type Ad3 } from "./ad3.js";
import { aioverview1InternalSchema, aioverview1Schema, type Aioverview1 } from "./aioverview1.js";
import {
  comparisonShoppingSitesVariantXblicbSchema,
  type ComparisonShoppingSitesVariantXblicb,
} from "./comparison-shopping-sites-variant-xblicb.js";
import {
  discussionsAndForumsVariantJssvupSchema,
  type DiscussionsAndForumsVariantJssvup,
} from "./discussions-and-forums-variant-jssvup.js";
import { eventsVariantMgnkveSchema, type EventsVariantMgnkve } from "./events-variant-mgnkve.js";
import {
  financeQuoteVariantNugpplSchema,
  type FinanceQuoteVariantNugppl,
} from "./finance-quote-variant-nugppl.js";
import { flightSchema, type Flight } from "./flight.js";
import { hotelResultSchema, type HotelResult } from "./hotel-result.js";
import {
  inlineImagesVariantDamrosSchema,
  type InlineImagesVariantDamros,
} from "./inline-images-variant-damros.js";
import {
  knowledgeGraphVariantZgpizoSchema,
  type KnowledgeGraphVariantZgpizo,
} from "./knowledge-graph-variant-zgpizo.js";
import {
  latestPostsVariantYhkgtsSchema,
  type LatestPostsVariantYhkgts,
} from "./latest-posts-variant-yhkgts.js";
import { localResultInternalSchema, localResultSchema, type LocalResult } from "./local-result.js";
import { organicResult1Schema, type OrganicResult1 } from "./organic-result1.js";
import { peopleAlsoAskSchema, type PeopleAlsoAsk } from "./people-also-ask.js";
import { peopleAreSayingSchema, type PeopleAreSaying } from "./people-are-saying.js";
import { productResultInternalSchema, productResultSchema, type ProductResult } from "./product-result.js";
import { recipeSchema, type Recipe } from "./recipe.js";
import { relatedSearchSchema, type RelatedSearch } from "./related-search.js";
import {
  relatedWebsitesVariantJlbjibSchema,
  type RelatedWebsitesVariantJlbjib,
} from "./related-websites-variant-jlbjib.js";
import { shoppingCard2InternalSchema, shoppingCard2Schema, type ShoppingCard2 } from "./shopping-card2.js";
import {
  shortVideosVariantThynjrSchema,
  type ShortVideosVariantThynjr,
} from "./short-videos-variant-thynjr.js";
import {
  sportsResultsVariantJeeixrSchema,
  type SportsResultsVariantJeeixr,
} from "./sports-results-variant-jeeixr.js";
import { storesVariantTfprouSchema, type StoresVariantTfprou } from "./stores-variant-tfprou.js";
import { thingsToKnow1Schema, type ThingsToKnow1 } from "./things-to-know1.js";
import { topSightsVariantTwoirqSchema, type TopSightsVariantTwoirq } from "./top-sights-variant-twoirq.js";
import { topStorySchema, type TopStory } from "./top-story.js";
import {
  transitResultsVariantHfodjmSchema,
  type TransitResultsVariantHfodjm,
} from "./transit-results-variant-hfodjm.js";
import { videosVariantAdkpxySchema, type VideosVariantAdkpxy } from "./videos-variant-adkpxy.js";
import { weatherWithLocationSchema, type WeatherWithLocation } from "./weather-with-location.js";

export type ResultGoogleMonitorResponse = {
  /** Organic search results from Google */
  organicResults?: OrganicResult1[];
  /** People Also Ask questions from Google */
  peopleAlsoAsk?: PeopleAlsoAsk[];
  /**
   * Cards from Google's "What people are saying" / "Trending posts and discussions" SERP module.
   * The field is omitted from `result` when no such module appears on the SERP, so clients should
   * treat it as optional rather than expecting an empty array.
   */
  peopleAreSaying?: PeopleAreSaying[];
  /**
   * The news articles of Google's "Top stories" block, on desktop and mobile, in page order. Google
   * names the block for the language and the query ("Top stories", "News", "Schlagzeilen"). On
   * mobile, the cards of the story rows that open with a tap are not returned. The field is omitted
   * from `result` when the block does not appear on the SERP, so clients should treat it as
   * optional rather than expecting an empty array.
   */
  topStories?: TopStory[];
  /**
   * Cards from Google's Recipes carousel, on desktop and mobile. Only the cards in the page as
   * first loaded are returned. The field is omitted from `result` when no Recipes carousel appears
   * on the SERP, so clients should treat it as optional rather than expecting an empty array.
   */
  recipes?: Recipe[];
  /**
   * Places from Google's local pack (the map-backed "3-pack" of local businesses on local-intent
   * queries, e.g. "best pizza in new york city"). The field is omitted from `result` when no local
   * pack appears on the SERP, so clients should treat it as optional rather than expecting an empty
   * array. Returned on desktop and mobile. Google's separate hotels/travel pack is not surfaced.
   */
  localResults?: LocalResult[];
  /**
   * Absolute URL of the local pack's "More places" / "More businesses" control — Google's expanded
   * Local Finder for the query. Returned only alongside `localResults` when the SERP renders the
   * control.
   */
  localResultsMoreLink?: string;
  /** Related search suggestions */
  relatedSearches?: RelatedSearch[];
  /**
   * Sponsored ad results from Google search, including text ads (`type: RESULT`) and shopping-style
   * sponsored cards (`type: SHOPPING_CARD`) from the right-hand-side and top-of-page carousels and
   * from hotel cards inside text ads.
   */
  ads?: Ad3[];
  /**
   * Google AI Overview data (if requested). Omitted when Google shows no AI Overview for the query.
   */
  aioverview?: Aioverview1;
  /**
   * Shopping product cards extracted from the SERP's organic shopping grids ("Popular products" /
   * "More products"). The field is omitted from `result` when no shopping section is present, so
   * clients should treat it as optional rather than expecting an empty array. Cards carry no
   * product URL: they open a Google-side overlay rather than an external page.
   */
  shoppingCards?: ShoppingCard2[];
  knowledgeGraph?: KnowledgeGraphVariantZgpizo;
  /**
   * Merchant offers from the right-rail product panel. At most one entry, present only when Google
   * shows the panel; no request flag needed. See [product
   * results](/api-reference/endpoint/google/product-results).
   */
  productResults?: ProductResult[];
  sportsResults?: SportsResultsVariantJeeixr;
  relatedWebsites?: RelatedWebsitesVariantJlbjib;
  inlineImages?: InlineImagesVariantDamros;
  videos?: VideosVariantAdkpxy;
  shortVideos?: ShortVideosVariantThynjr;
  weather?: WeatherWithLocation;
  latestPosts?: LatestPostsVariantYhkgts;
  financeQuote?: FinanceQuoteVariantNugppl;
  events?: EventsVariantMgnkve;
  discussionsAndForums?: DiscussionsAndForumsVariantJssvup;
  /**
   * Google's "Things to know" blocks, in page order, on desktop and mobile. Each block lists facets
   * of the query's topic, each a label with a question under it. The field is omitted from `result`
   * when no such block appears on the SERP, so clients should treat it as optional rather than
   * expecting an empty array.
   */
  thingsToKnow?: ThingsToKnow1[];
  transitResults?: TransitResultsVariantHfodjm;
  /**
   * Google's flights blocks, one item for each block, in page order: the Google Flights widget and
   * the airline options, airline websites, route and origins blocks. The key is omitted from
   * `result` when the SERP has no flights block.
   */
  flights?: Flight[];
  /**
   * Google's hotel blocks, in page order: the hotel pack, More hotels carousels, Hotels in popular
   * areas, and the EU hotel unit and hotel websites (hotels in a sponsored carousel come in `ads`).
   * The key is omitted from `result` when the SERP has no hotel block.
   */
  hotelResults?: HotelResult[];
  stores?: StoresVariantTfprou;
  comparisonShoppingSites?: ComparisonShoppingSitesVariantXblicb;
  topSights?: TopSightsVariantTwoirq;
  /** Raw HTML from Google search page (if requested) */
  html?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resultGoogleMonitorResponseProperties: s.Shape<ResultGoogleMonitorResponse> = {
  organicResults: s.optional(s.array(s.lazy(() => organicResult1Schema))),
  peopleAlsoAsk: s.optional(s.array(s.lazy(() => peopleAlsoAskSchema))),
  peopleAreSaying: s.optional(s.array(s.lazy(() => peopleAreSayingSchema))),
  topStories: s.optional(s.array(s.lazy(() => topStorySchema))),
  recipes: s.optional(s.array(s.lazy(() => recipeSchema))),
  localResults: s.optional(s.array(s.lazy(() => localResultInternalSchema))),
  localResultsMoreLink: s.optional(s.string()),
  relatedSearches: s.optional(s.array(s.lazy(() => relatedSearchSchema))),
  ads: s.optional(s.array(s.lazy(() => ad3InternalSchema))),
  aioverview: s.optional(s.lazy(() => aioverview1InternalSchema)),
  shoppingCards: s.optional(s.array(s.lazy(() => shoppingCard2InternalSchema))),
  knowledgeGraph: s.optional(s.lazy(() => knowledgeGraphVariantZgpizoSchema)),
  productResults: s.optional(s.array(s.lazy(() => productResultInternalSchema))),
  sportsResults: s.optional(s.lazy(() => sportsResultsVariantJeeixrSchema)),
  relatedWebsites: s.optional(s.lazy(() => relatedWebsitesVariantJlbjibSchema)),
  inlineImages: s.optional(s.lazy(() => inlineImagesVariantDamrosSchema)),
  videos: s.optional(s.lazy(() => videosVariantAdkpxySchema)),
  shortVideos: s.optional(s.lazy(() => shortVideosVariantThynjrSchema)),
  weather: s.optional(s.lazy(() => weatherWithLocationSchema)),
  latestPosts: s.optional(s.lazy(() => latestPostsVariantYhkgtsSchema)),
  financeQuote: s.optional(s.lazy(() => financeQuoteVariantNugpplSchema)),
  events: s.optional(s.lazy(() => eventsVariantMgnkveSchema)),
  discussionsAndForums: s.optional(s.lazy(() => discussionsAndForumsVariantJssvupSchema)),
  thingsToKnow: s.optional(s.array(s.lazy(() => thingsToKnow1Schema))),
  transitResults: s.optional(s.lazy(() => transitResultsVariantHfodjmSchema)),
  flights: s.optional(s.array(s.lazy(() => flightSchema))),
  hotelResults: s.optional(s.array(s.lazy(() => hotelResultSchema))),
  stores: s.optional(s.lazy(() => storesVariantTfprouSchema)),
  comparisonShoppingSites: s.optional(s.lazy(() => comparisonShoppingSitesVariantXblicbSchema)),
  topSights: s.optional(s.lazy(() => topSightsVariantTwoirqSchema)),
  html: s.optional(s.array(s.string())),
};

export const resultGoogleMonitorResponseInternalSchema: Schema<ResultGoogleMonitorResponse> =
  s.object<ResultGoogleMonitorResponse>(resultGoogleMonitorResponseProperties, {
    additionalProperties: s.json(),
  });

export const resultGoogleMonitorResponseSchema: Schema<ResultGoogleMonitorResponse> = s.lazySchema(() =>
  s.object<ResultGoogleMonitorResponse>(
    {
      ...resultGoogleMonitorResponseProperties,
      localResults: s.optional(s.array(s.lazy(() => localResultSchema))),
      ads: s.optional(s.array(s.lazy(() => ad3Schema))),
      aioverview: s.optional(s.lazy(() => aioverview1Schema)),
      shoppingCards: s.optional(s.array(s.lazy(() => shoppingCard2Schema))),
      productResults: s.optional(s.array(s.lazy(() => productResultSchema))),
      html: s.optional(s.array(s.string().check(s.url()))),
    },
    { additionalProperties: s.json() },
  ),
);
