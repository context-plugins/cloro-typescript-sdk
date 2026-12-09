import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countryCode4Schema, type CountryCode4 } from "./country-code4.js";
import { device2Schema, type Device2 } from "./device2.js";
import { includeWithAioverviewSchema, type IncludeWithAioverview } from "./include-with-aioverview.js";
import { udmSchema, type Udm } from "./udm.js";

export type GoogleMonitorRequest = {
  /**
   * The search query to execute on Google. Required unless you supply 'url' instead — the two are
   * mutually exclusive.
   */
  query?: string;
  /**
   * A complete Google web search URL to run instead of building the request from 'query' and the
   * targeting fields. Must be an absolute http(s) URL on a Google web search host (google.com,
   * google.co.uk, www.google.de, ...), with the path '/search' and a non-empty 'q'. Mutually
   * exclusive with 'query', 'location', 'uule' and 'pages' — the URL owns those values. cloro
   * applies a fixed set of query parameters — 'q', 'gl', 'hl', 'uule', 'num' (read as result
   * depth), 'start', 'tbs', 'safe' and 'udm' (only udm=14; cloro drops any other udm) — and drops
   * anything else. URLs carrying 'tbm' are rejected, because they target a Google vertical with its
   * own endpoint and pricing (use POST /v1/monitor/google/news for tbm=nws).
   */
  url?: string;
  country?: CountryCode4;
  /**
   * Alternative to `country`, using Google's own parameter name for the result geography. Same ISO
   * 3166-1 alpha-2 codes, accepted in either case (`us` or `US`), and must be a country the
   * endpoint supports — see `GET /v1/countries`. Provide `country` or `gl`; sending both with
   * different values is a `400`.
   */
  gl?: string;
  /**
   * Interface language, as Google's own `hl` parameter (e.g. `en`, `de`, `pt-BR`). Free-form and
   * case-insensitive — Google owns the list of codes. Overrides the language cloro derives from the
   * country, so the interface language and the result geography can differ.
   */
  hl?: string;
  /**
   * Google canonical location name for geo-targeted results, in comma-separated format:
   * 'City,Region,Country' (see
   * https://developers.google.com/google-ads/api/reference/data/geotargets for all ~100,000
   * supported locations). Use alongside 'country' for city-level precision. Mutually exclusive with
   * 'uule' — provide one or the other, not both. Cannot be combined with 'url'. When both
   * `location` and `uule` are omitted, cloro pins results to the country's canonical location (e.g.
   * `Portugal` for `PT`) where it has one; otherwise Google geolocates from the proxy's exit IP.
   */
  location?: string;
  /**
   * Pre-encoded Google UULE string for precise geo-targeting. Use this when you have a pre-built
   * UULE value instead of a location name. Mutually exclusive with 'location' — provide one or the
   * other, not both. Cannot be combined with 'url'; put 'uule' in the URL's query string instead.
   */
  uule?: string;
  device?: Device2;
  /**
   * Number of search results pages to scrape (1-10). Paid add-on: +2 credits per page after the
   * first ([pricing](/guides/providers#google-search-multi-page-pricing)). Cannot be combined with
   * 'url' — in that shape, depth comes from the URL's 'num' (rounded up to whole pages of 10,
   * capped at 10 pages).
   *
   * @default 1
   */
  pages?: number;
  udm?: Udm;
  include?: IncludeWithAioverview;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const googleMonitorRequestProperties: s.Shape<GoogleMonitorRequest> = {
  query: s.optional(s.string()),
  url: s.optional(s.string()),
  country: s.optional(s.lazy(() => countryCode4Schema)),
  gl: s.optional(s.string()),
  hl: s.optional(s.string()),
  location: s.optional(s.string()),
  uule: s.optional(s.string()),
  device: s.optional(s.lazy(() => device2Schema)),
  pages: s.defaulted(s.int(), 1),
  udm: s.optional(s.lazy(() => udmSchema)),
  include: s.optional(s.lazy(() => includeWithAioverviewSchema)),
};

export const googleMonitorRequestInternalSchema: Schema<GoogleMonitorRequest> =
  s.object<GoogleMonitorRequest>(googleMonitorRequestProperties, { additionalProperties: s.json() });

export const googleMonitorRequestSchema: Schema<GoogleMonitorRequest> = s.lazySchema(() =>
  s.object<GoogleMonitorRequest>(
    {
      ...googleMonitorRequestProperties,
      query: s.optional(s.string().check(s.minLength(1), s.maxLength(10000))),
      url: s.optional(s.string().check(s.url())),
      pages: s.defaulted(s.int().check(s.gte(1), s.lte(10)), 1),
    },
    { additionalProperties: s.json() },
  ),
);
