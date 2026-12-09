import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { chatGptResultInternalSchema, chatGptResultSchema, type ChatGptResult } from "../chat-gpt-result.js";

/**
 * ChatGPT's response data. An array, with one response for each prompt in order, when `prompt` is
 * an array.
 */
export type ResultChatGptMonitorResponse = ChatGptResult | ChatGptResult[];

export const resultChatGptMonitorResponseInternalSchema: Schema<ResultChatGptMonitorResponse> =
  s.of<ResultChatGptMonitorResponse>(
    s.union([s.lazy(() => chatGptResultInternalSchema), s.array(s.lazy(() => chatGptResultInternalSchema))]),
  );

export const resultChatGptMonitorResponseSchema: Schema<ResultChatGptMonitorResponse> = s.lazySchema(() =>
  s.of<ResultChatGptMonitorResponse>(
    s.union([s.lazy(() => chatGptResultSchema), s.array(s.lazy(() => chatGptResultSchema))]),
  ),
);
