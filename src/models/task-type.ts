import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The AI provider to use for this task. */
export const TaskType = {
  Aimode: "AIMODE",
  BingAimode: "BING_AIMODE",
  Bing: "BING",
  Google: "GOOGLE",
  GoogleNews: "GOOGLE_NEWS",
  GoogleProduct: "GOOGLE_PRODUCT",
  Gemini: "GEMINI",
  Chatgpt: "CHATGPT",
  MetaAi: "META_AI",
} as const;
export type TaskType = (typeof TaskType)[keyof typeof TaskType] | (string & {});

export const taskTypeSchema: EnumSchema<TaskType> = s.enumOf<TaskType>(TaskType);
