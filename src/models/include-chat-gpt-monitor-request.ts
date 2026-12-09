import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncludeChatGptMonitorRequest = {
  /** Include a URL to the full HTML of the response @default false */
  html?: boolean;
  /** Include markdown-formatted response in the result @default false */
  markdown?: boolean;
  /**
   * Include ChatGPT's raw response payload. Paid add-on: one flat +2 credits covers any combination
   * of `rawResponse`, `searchQueries`, `ads` and `shopping`
   * ([pricing](/guides/providers#chatgpt-additional-features)).
   *
   * @default false
   */
  rawResponse?: boolean;
  /**
   * Include the query fan-out ChatGPT used to generate the response. Paid add-on: one flat +2
   * credits covers any combination of `rawResponse`, `searchQueries`, `ads` and `shopping`
   * ([pricing](/guides/providers#chatgpt-additional-features)).
   *
   * @default false
   */
  searchQueries?: boolean;
  /**
   * Include ads displayed in ChatGPT response. ChatGPT currently shows ads only in answers to a
   * follow-up prompt, and far more often on the legacy interface: send `prompt` as an array with
   * `legacy: true`. Paid add-on: one flat +2 credits covers any combination of `rawResponse`,
   * `searchQueries`, `ads` and `shopping`
   * ([pricing](/guides/providers#chatgpt-additional-features)).
   *
   * @default false
   */
  ads?: boolean;
  /**
   * Include shopping cards and inline products with pricing and offers. Paid add-on: one flat +2
   * credits covers any combination of `rawResponse`, `searchQueries`, `ads` and `shopping`
   * ([pricing](/guides/providers#chatgpt-additional-features)).
   *
   * @default false
   */
  shopping?: boolean;
  /**
   * Add the rationale and reviews from each product's sheet as `productDetails`. Needs `shopping`.
   * +2 credits on top of `shopping`.
   *
   * @default false
   */
  productDetails?: boolean;
  /**
   * Include a place profile for each map entry, in `result.mapsSidebars`. Adds +1 credit per
   * profile returned. Needs `legacy: true`.
   *
   * @default false
   */
  maps?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includeChatGptMonitorRequestSchema: Schema<IncludeChatGptMonitorRequest> =
  s.object<IncludeChatGptMonitorRequest>(
    {
      html: s.defaulted(s.boolean(), false),
      markdown: s.defaulted(s.boolean(), false),
      rawResponse: s.defaulted(s.boolean(), false),
      searchQueries: s.defaulted(s.boolean(), false),
      ads: s.defaulted(s.boolean(), false),
      shopping: s.defaulted(s.boolean(), false),
      productDetails: s.defaulted(s.boolean(), false),
      maps: s.defaulted(s.boolean(), false),
    },
    { additionalProperties: s.json() },
  );
