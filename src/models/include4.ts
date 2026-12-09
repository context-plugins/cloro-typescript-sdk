import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aioverviewWithExpandSchema, type AioverviewWithExpand } from "./aioverview-with-expand.js";

/** Optional flags for including additional response data */
export type Include4 = {
  /** Include raw HTML response from Google search @default false */
  html?: boolean;
  aioverview?: AioverviewWithExpand;
  /**
   * Hydrate AI-Overview-type People Also Ask items with markdown content and sources. Paid add-on:
   * one flat +2 credits covers `aioverview` and `paaAioverview`, alone or together
   * ([pricing](/guides/providers#google-search-multi-page-pricing)). Each hydrated item adds one
   * scraper fetch (typically 1-2 per page), so responses take longer.
   *
   * @default false
   */
  paaAioverview?: boolean;
  /**
   * Ignored since 8th September 2026. Every redirect link now ships as `redirectLink` beside its
   * destination, so both are returned without this flag. Requests still sending it behave as if it
   * were absent.
   *
   * @deprecated
   *
   * @default false
   */
  googleGoto?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const include4Schema: Schema<Include4> = s.object<Include4>(
  {
    html: s.defaulted(s.boolean(), false),
    aioverview: s.optional(s.lazy(() => aioverviewWithExpandSchema)),
    paaAioverview: s.defaulted(s.boolean(), false),
    googleGoto: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
