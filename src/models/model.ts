import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Model = {
  Aimode: "aimode",
  Aioverview: "aioverview",
  Bing: "bing",
  BingAimode: "bing_aimode",
  Chatgpt: "chatgpt",
  Gemini: "gemini",
  Google: "google",
  MetaAi: "meta_ai",
} as const;
export type Model = (typeof Model)[keyof typeof Model] | (string & {});

export const modelSchema: EnumSchema<Model> = s.enumOf<Model>(Model);
