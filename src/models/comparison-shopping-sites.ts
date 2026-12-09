import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { product1Schema, type Product1 } from "./product1.js";

/**
 * Google's comparison shopping sites block, on desktop and mobile. In the EEA, Google shows it on
 * product queries (e.g. "fiets kopen") under the EU Digital Markets Act: a list of comparison
 * shopping sites, each with a carousel of products. The field is omitted from `result` when no such
 * block appears on the SERP, so clients should treat it as optional.
 */
export type ComparisonShoppingSites = {
  /**
   * Heading of the block as shown (e.g. "Vergelijkingssites", "Comparison sites"), sometimes a
   * category (e.g. "Air Fryers"). Absent when Google shows none.
   */
  title?: string;
  /**
   * The products of every site in one list, in page order. The page opens the first site only: the
   * products of the other sites, and of the sites behind "More products", have `expanded: false`.
   * Values are text as Google shows them, in the language of the SERP.
   */
  products: Product1[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const comparisonShoppingSitesSchema: Schema<ComparisonShoppingSites> =
  s.object<ComparisonShoppingSites>(
    {
      title: s.optional(s.string()),
      products: s.array(s.lazy(() => product1Schema)),
    },
    { additionalProperties: s.json() },
  );
