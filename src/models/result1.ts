import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ad2InternalSchema, ad2Schema, type Ad2 } from "./ad2.js";
import { aioverviewVariantBchiijSchema, type AioverviewVariantBchiij } from "./aioverview-variant-bchiij.js";
import { organicResultSchema, type OrganicResult } from "./organic-result.js";

/** Bing search results data */
export type Result1 = {
  /**
   * Organic results of the first results page, in the shape of the Google Search `organicResults`
   */
  organicResults: OrganicResult[];
  /**
   * The ads on the results page, in the shape of the Google Search `ads`: text ads (`type: RESULT`)
   * and shopping cards (`type: SHOPPING_CARD`), in page order. Returned on every request, with no
   * `include` flag and no extra credits. Omitted when the page has no ads.
   */
  ads?: Ad2[];
  aioverview?: AioverviewVariantBchiij;
  /**
   * A URL to the full HTML of the results page that Bing rendered. Only when `include.html` is
   * `true`
   */
  html?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const result1Properties: s.Shape<Result1> = {
  organicResults: s.array(s.lazy(() => organicResultSchema)),
  ads: s.optional(s.array(s.lazy(() => ad2InternalSchema))),
  aioverview: s.optional(s.lazy(() => aioverviewVariantBchiijSchema)),
  html: s.optional(s.array(s.string())),
};

export const result1InternalSchema: Schema<Result1> = s.object<Result1>(result1Properties, {
  additionalProperties: s.json(),
});

export const result1Schema: Schema<Result1> = s.lazySchema(() =>
  s.object<Result1>(
    {
      ...result1Properties,
      ads: s.optional(s.array(s.lazy(() => ad2Schema))),
      html: s.optional(s.array(s.string().check(s.url()))),
    },
    { additionalProperties: s.json() },
  ),
);
