import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countryCode6Schema, type CountryCode6 } from "./country-code6.js";
import {
  includeBingAiModeMonitorRequestSchema,
  type IncludeBingAiModeMonitorRequest,
} from "./include-bing-ai-mode-monitor-request.js";
import { stateParameterSchema, type StateParameter } from "./state-parameter.js";

export type BingAiModeMonitorRequest = {
  /**
   * The prompt to send to Bing AI Mode. Bing puts the prompt in the page URL, so the limit is 3,500
   * characters after URL encoding. A letter, digit or space counts as 1, most punctuation as 3, an
   * accented or Cyrillic letter as 6, and a Chinese, Japanese or Korean character as 9. Thus a CJK
   * prompt can have a maximum of 388 characters. A longer prompt returns a 400 error: "Prompt is
   * too long (max 3,500 characters, fewer for non-Latin scripts)". The prompt cannot contain
   * `site:` or `url:` in any letter case, even inside a word such as `composite:` or `Website:`,
   * because Bing AI Mode reads them as search operators and does not answer. Such a prompt returns
   * a 400 error: "Prompt cannot contain "site:" or "url:", which Bing AI Mode reads as search
   * operators and does not answer. A space before the colon ("site :") avoids it."
   */
  prompt: string;
  country: CountryCode6;
  state?: StateParameter;
  include?: IncludeBingAiModeMonitorRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const bingAiModeMonitorRequestProperties: s.Shape<BingAiModeMonitorRequest> = {
  prompt: s.string(),
  country: countryCode6Schema,
  state: s.optional(s.lazy(() => stateParameterSchema)),
  include: s.optional(s.lazy(() => includeBingAiModeMonitorRequestSchema)),
};

export const bingAiModeMonitorRequestInternalSchema: Schema<BingAiModeMonitorRequest> =
  s.object<BingAiModeMonitorRequest>(bingAiModeMonitorRequestProperties, { additionalProperties: s.json() });

export const bingAiModeMonitorRequestSchema: Schema<BingAiModeMonitorRequest> = s.lazySchema(() =>
  s.object<BingAiModeMonitorRequest>(
    {
      ...bingAiModeMonitorRequestProperties,
      prompt: s.string().check(s.minLength(1), s.maxLength(3500)),
    },
    { additionalProperties: s.json() },
  ),
);
