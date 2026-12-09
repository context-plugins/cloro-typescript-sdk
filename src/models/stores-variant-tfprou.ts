import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { item5Schema, type Item5 } from "./item5.js";

export type StoresVariantTfprou = {
  /**
   * Every merchant of the block, in page order: the ones that the page shows, then the ones behind
   * "Show more", with `expanded: false`. Text fields are as Google shows them, in the language of
   * the SERP.
   */
  items: Item5[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storesVariantTfprouSchema: Schema<StoresVariantTfprou> = s.object<StoresVariantTfprou>(
  {
    items: s.array(s.lazy(() => item5Schema)),
  },
  { additionalProperties: s.json() },
);
