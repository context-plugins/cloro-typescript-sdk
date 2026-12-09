import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Discriminator for the underlying citation event: `searchResult` for inline search citations,
 * `groupedWebpage` for grouped-webpage cards.
 */
export const Type1 = {
  SearchResult: "searchResult",
  GroupedWebpage: "groupedWebpage",
} as const;
export type Type1 = (typeof Type1)[keyof typeof Type1] | (string & {});

export const type1Schema: EnumSchema<Type1> = s.enumOf<Type1>(Type1);
