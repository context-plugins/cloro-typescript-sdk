import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandAd1InternalSchema, brandAd1Schema, type BrandAd1 } from "./brand-ad1.js";
import { cardInternalSchema, cardSchema, type Card } from "./card.js";

export type Ad1 = {
  brand: BrandAd1;
  /** Array of carousel cards in the ad */
  cards: Card[];
  /**
   * OpenAI serving status for the ad. `allowed` means the ad was eligible to serve; `hidden` means
   * OpenAI filtered it (for example, an integrity check).
   */
  visibility: string;
  /**
   * The ad's slot position in OpenAI's served ad response. This reflects served order, not what was
   * shown — use `rendered` for actual exposure.
   */
  adsResponseIndex: number;
  /**
   * Whether the ad was shown as a visible card in the response. OpenAI serves several candidates
   * but the interface renders at most one; ads with `rendered: false` were served but not
   * displayed.
   */
  rendered: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ad1Properties: s.Shape<Ad1> = {
  brand: brandAd1InternalSchema,
  cards: s.array(s.lazy(() => cardInternalSchema)),
  visibility: s.string(),
  adsResponseIndex: s.int(),
  rendered: s.boolean(),
};

export const ad1InternalSchema: Schema<Ad1> = s.object<Ad1>(ad1Properties, {
  additionalProperties: s.json(),
});

export const ad1Schema: Schema<Ad1> = s.lazySchema(() =>
  s.object<Ad1>(
    {
      ...ad1Properties,
      brand: brandAd1Schema,
      cards: s.array(s.lazy(() => cardSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
