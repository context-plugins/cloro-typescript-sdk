import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countryCode1Schema, type CountryCode1 } from "./country-code1.js";
import {
  includeChatGptMonitorRequestSchema,
  type IncludeChatGptMonitorRequest,
} from "./include-chat-gpt-monitor-request.js";
import { stateParameterSchema, type StateParameter } from "./state-parameter.js";
import { promptInternalSchema, promptSchema, type Prompt } from "./unions/prompt.js";

export type ChatGptMonitorRequest = {
  /**
   * The prompt to send to ChatGPT, or an array of up to 5 prompts for a multi-turn conversation.
   * With an array, ChatGPT answers the prompts in order, in the same conversation, and `result` is
   * an array with one response for each prompt. Each prompt after the first costs +1 credit
   * ([pricing](/guides/providers#chatgpt-additional-features)).
   */
  prompt: Prompt;
  country: CountryCode1;
  include?: IncludeChatGptMonitorRequest;
  /**
   * Serve ChatGPT's legacy desktop interface instead of the default mobile-web one. The legacy
   * interface streams the answer as an event stream, so `result.model`, `result.searchQueries` and
   * `result.mapSearchQueries` are populated. ChatGPT shows ads far more often on this interface.
   * Best-effort and temporary: OpenAI controls which interface it serves and can retire the legacy
   * one at any time, so a request can still come back in the mobile-web shape. Handle both.
   * Defaults to false.
   *
   * @default false
   */
  legacy?: boolean;
  /**
   * Do not force ChatGPT's web search. cloro returns the answer ChatGPT gives on its own, which
   * uses web search only when ChatGPT decides to, so `result.sources`, `result.citationPills` and
   * `result.searchQueries` are often empty. Defaults to false: web search is forced on every
   * request.
   *
   * @default false
   */
  disableWebSearch?: boolean;
  state?: StateParameter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const chatGptMonitorRequestProperties: s.Shape<ChatGptMonitorRequest> = {
  prompt: promptInternalSchema,
  country: countryCode1Schema,
  include: s.optional(s.lazy(() => includeChatGptMonitorRequestSchema)),
  legacy: s.defaulted(s.boolean(), false),
  disableWebSearch: s.defaulted(s.boolean(), false),
  state: s.optional(s.lazy(() => stateParameterSchema)),
};

export const chatGptMonitorRequestInternalSchema: Schema<ChatGptMonitorRequest> =
  s.object<ChatGptMonitorRequest>(chatGptMonitorRequestProperties, { additionalProperties: s.json() });

export const chatGptMonitorRequestSchema: Schema<ChatGptMonitorRequest> = s.lazySchema(() =>
  s.object<ChatGptMonitorRequest>(
    {
      ...chatGptMonitorRequestProperties,
      prompt: promptSchema,
    },
    { additionalProperties: s.json() },
  ),
);
