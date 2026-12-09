import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { product1Schema, type Product1 } from "./product1.js";

export type ComparisonShoppingSitesVariantXblicb = {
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

export const comparisonShoppingSitesVariantXblicbSchema: Schema<ComparisonShoppingSitesVariantXblicb> =
  s.object<ComparisonShoppingSitesVariantXblicb>(
    {
      title: s.optional(s.string()),
      products: s.array(s.lazy(() => product1Schema)),
    },
    { additionalProperties: s.json() },
  );
