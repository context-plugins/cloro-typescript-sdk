import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeWithoutMarkdownSchema, type IncludeWithoutMarkdown } from "./include-without-markdown.js";

export type V1MonitorGoogleNewsRequest = {
  /** The search query to execute on Google News */
  query?: string;
  country: unknown;
  /**
   * Alternative to `country`, using Google's own parameter name for the result geography. Same ISO
   * 3166-1 alpha-2 codes, accepted in either case (`us` or `US`), and must be a country the
   * endpoint supports — see `GET /v1/countries`. Provide `country` or `gl`; sending both with
   * different values is a `400`.
   */
  gl: string;
  /**
   * Interface language, as Google's own `hl` parameter (e.g. `en`, `de`, `pt-BR`). Free-form and
   * case-insensitive — Google owns the list of codes. Overrides the language cloro derives from the
   * country, so the interface language and the result geography can differ.
   */
  hl?: string;
  device?: unknown;
  /**
   * Number of news results pages to scrape (1-10). Paid add-on: +2 credits per page after the first
   * ([pricing](/guides/providers#google-search-multi-page-pricing)).
   *
   * @default 1
   */
  pages?: number;
  include?: IncludeWithoutMarkdown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1MonitorGoogleNewsRequestProperties: s.Shape<V1MonitorGoogleNewsRequest> = {
  query: s.optional(s.string()),
  country: s.unknown(),
  gl: s.string(),
  hl: s.optional(s.string()),
  device: s.optional(s.unknown()),
  pages: s.defaulted(s.int(), 1),
  include: s.optional(s.lazy(() => includeWithoutMarkdownSchema)),
};

export const v1MonitorGoogleNewsRequestInternalSchema: Schema<V1MonitorGoogleNewsRequest> =
  s.object<V1MonitorGoogleNewsRequest>(v1MonitorGoogleNewsRequestProperties, {
    additionalProperties: s.json(),
  });

export const v1MonitorGoogleNewsRequestSchema: Schema<V1MonitorGoogleNewsRequest> = s.lazySchema(() =>
  s.object<V1MonitorGoogleNewsRequest>(
    {
      ...v1MonitorGoogleNewsRequestProperties,
      query: s.optional(s.string().check(s.minLength(1), s.maxLength(10000))),
      pages: s.defaulted(s.int().check(s.gte(1), s.lte(10)), 1),
    },
    { additionalProperties: s.json() },
  ),
);
