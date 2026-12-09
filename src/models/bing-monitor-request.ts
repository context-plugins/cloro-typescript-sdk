import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countryCode5Schema, type CountryCode5 } from "./country-code5.js";
import {
  includeBingMonitorRequestSchema,
  type IncludeBingMonitorRequest,
} from "./include-bing-monitor-request.js";

export type BingMonitorRequest = {
  /**
   * The search query. Bing puts the query in the page URL, so the limit is 3,500 characters after
   * URL encoding. A letter, digit or space counts as 1, most punctuation as 3, an accented or
   * Cyrillic letter as 6, and a Chinese, Japanese or Korean character as 9. A longer query returns
   * a 400 error: "Query is too long (max 3,500 characters, fewer for non-Latin scripts)".
   */
  query: string;
  country: CountryCode5;
  /**
   * Number of results pages to scrape (1-10). Paid add-on: +2 credits per page after the first
   * ([pricing](/guides/providers#provider-list-and-base-costs)).
   *
   * @default 1
   */
  pages?: number;
  /**
   * The result to start at, as in Bing's own `first` parameter (1 is the first result). `position`
   * counts from it. Bing shows no AI summary after its first page.
   *
   * @default 1
   */
  first?: number;
  include?: IncludeBingMonitorRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const bingMonitorRequestProperties: s.Shape<BingMonitorRequest> = {
  query: s.string(),
  country: countryCode5Schema,
  pages: s.defaulted(s.int(), 1),
  first: s.defaulted(s.int(), 1),
  include: s.optional(s.lazy(() => includeBingMonitorRequestSchema)),
};

export const bingMonitorRequestInternalSchema: Schema<BingMonitorRequest> = s.object<BingMonitorRequest>(
  bingMonitorRequestProperties,
  { additionalProperties: s.json() },
);

export const bingMonitorRequestSchema: Schema<BingMonitorRequest> = s.lazySchema(() =>
  s.object<BingMonitorRequest>(
    {
      ...bingMonitorRequestProperties,
      query: s.string().check(s.minLength(1), s.maxLength(3500)),
      pages: s.defaulted(s.int().check(s.gte(1), s.lte(10)), 1),
      first: s.defaulted(s.int().check(s.gte(1)), 1),
    },
    { additionalProperties: s.json() },
  ),
);
