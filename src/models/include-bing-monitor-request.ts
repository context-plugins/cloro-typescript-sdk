import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aioverviewInclude5Schema, type AioverviewInclude5 } from "./unions/aioverview-include5.js";

export type IncludeBingMonitorRequest = {
  /** Include a URL to the full HTML of the results page that Bing rendered @default false */
  html?: boolean;
  /**
   * Include the AI Overview, Bing's AI summary at the top of the results page, as
   * `result.aioverview`. `true`, `{}` and `{"markdown": false}` return it without `markdown`. Send
   * `{"markdown": true}` to also get `result.aioverview.markdown`. Paid add-on: +2 credits
   * ([pricing](/guides/providers#provider-list-and-base-costs)).
   */
  aioverview?: AioverviewInclude5;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includeBingMonitorRequestSchema: Schema<IncludeBingMonitorRequest> =
  s.object<IncludeBingMonitorRequest>(
    {
      html: s.defaulted(s.boolean(), false),
      aioverview: s.optional(s.lazy(() => aioverviewInclude5Schema)),
    },
    { additionalProperties: s.json() },
  );
