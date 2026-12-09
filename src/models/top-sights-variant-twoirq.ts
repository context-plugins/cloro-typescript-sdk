import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { item6Schema, type Item6 } from "./item6.js";

export type TopSightsVariantTwoirq = {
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

export const topSightsVariantTwoirqSchema: Schema<TopSightsVariantTwoirq> = s.object<TopSightsVariantTwoirq>(
  {
    title: s.optional(s.string()),
    items: s.array(s.lazy(() => item6Schema)),
    moreLink: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
