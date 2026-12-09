import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncludeBingAiModeMonitorRequest = {
  /** Include a URL to the full HTML of the page that Bing rendered @default false */
  html?: boolean;
  /**
   * Include the answer formatted in Markdown in the result. `result.markdown` is returned only when
   * this is `true`.
   *
   * @default false
   */
  markdown?: boolean;
  /**
   * Include the sponsored products and text ads that Bing shows above the answer in `result.ads`.
   * Paid add-on: +1 credit, also when Bing shows no ads
   * ([pricing](/guides/providers#provider-list-and-base-costs)).
   *
   * @default false
   */
  ads?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includeBingAiModeMonitorRequestSchema: Schema<IncludeBingAiModeMonitorRequest> =
  s.object<IncludeBingAiModeMonitorRequest>(
    {
      html: s.defaulted(s.boolean(), false),
      markdown: s.defaulted(s.boolean(), false),
      ads: s.defaulted(s.boolean(), false),
    },
    { additionalProperties: s.json() },
  );
