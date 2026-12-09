import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter countries available for a specific model. Omit to return all supported countries. */
export const ModelGetCountries = {
  Aimode: "aimode",
  Aioverview: "aioverview",
  Bing: "bing",
  BingAimode: "bing_aimode",
  Chatgpt: "chatgpt",
  Gemini: "gemini",
  Google: "google",
  MetaAi: "meta_ai",
} as const;
export type ModelGetCountries = (typeof ModelGetCountries)[keyof typeof ModelGetCountries] | (string & {});

export const modelGetCountriesSchema: EnumSchema<ModelGetCountries> =
  s.enumOf<ModelGetCountries>(ModelGetCountries);
