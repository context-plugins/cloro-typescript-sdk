import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The AI provider for this task. */
export const TaskType1 = {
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
export type TaskType1 = (typeof TaskType1)[keyof typeof TaskType1] | (string & {});

export const taskType1Schema: EnumSchema<TaskType1> = s.enumOf<TaskType1>(TaskType1);
