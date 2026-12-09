import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultChatGptMonitorResponseInternalSchema,
  resultChatGptMonitorResponseSchema,
  type ResultChatGptMonitorResponse,
} from "./unions/result-chat-gpt-monitor-response.js";

export type ChatGptMonitorResponse = {
  success: boolean;
  /**
   * ChatGPT's response data. An array, with one response for each prompt in order, when `prompt` is
   * an array.
   */
  result: ResultChatGptMonitorResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const chatGptMonitorResponseProperties: s.Shape<ChatGptMonitorResponse> = {
  success: s.boolean(),
  result: resultChatGptMonitorResponseInternalSchema,
};

export const chatGptMonitorResponseInternalSchema: Schema<ChatGptMonitorResponse> =
  s.object<ChatGptMonitorResponse>(chatGptMonitorResponseProperties, { additionalProperties: s.json() });

export const chatGptMonitorResponseSchema: Schema<ChatGptMonitorResponse> = s.lazySchema(() =>
  s.object<ChatGptMonitorResponse>(
    {
      ...chatGptMonitorResponseProperties,
      result: resultChatGptMonitorResponseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
