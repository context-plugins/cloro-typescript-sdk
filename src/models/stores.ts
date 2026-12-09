import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { item5Schema, type Item5 } from "./item5.js";

/**
 * Google's Stores block, on desktop and mobile: the merchants that Google shows on shopping queries
 * (e.g. "air fryer") in EU countries. The field is omitted from `result` when no Stores block
 * appears on the SERP, so clients should treat it as optional.
 */
export type Stores = {
  /**
   * Every merchant of the block, in page order: the ones that the page shows, then the ones behind
   * "Show more", with `expanded: false`. Text fields are as Google shows them, in the language of
   * the SERP.
   */
  items: Item5[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storesSchema: Schema<Stores> = s.object<Stores>(
  {
    items: s.array(s.lazy(() => item5Schema)),
  },
  { additionalProperties: s.json() },
);
