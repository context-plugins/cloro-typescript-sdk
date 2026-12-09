import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { item6Schema, type Item6 } from "./item6.js";

/**
 * Google's "Top sights" block, on desktop and mobile: the sights to visit that Google shows on
 * travel queries about a city or a place (e.g. "things to do in rome", "cliffs of moher"), also
 * shown as "Things to do" or "Things to do nearby". The field is omitted from `result` when no such
 * block appears on the SERP, so clients should treat it as optional.
 */
export type TopSights = {
  /**
   * Heading of the block as shown (e.g. "Top sights in Rome", "Things to do nearby"). Present only
   * when the block shows a heading.
   */
  title?: string;
  /**
   * The sights, in page order, including the ones behind the carousel's arrow. These sights are not
   * in `localResults`. Values are text as Google shows them, in the language of the SERP.
   */
  items: Item6[];
  /**
   * The "More things to do" link: Google's search for more things to do (absolute URL). Present
   * only when the block shows the link.
   */
  moreLink?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topSightsSchema: Schema<TopSights> = s.object<TopSights>(
  {
    title: s.optional(s.string()),
    items: s.array(s.lazy(() => item6Schema)),
    moreLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
