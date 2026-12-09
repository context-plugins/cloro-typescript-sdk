import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productResultInternalSchema, productResultSchema, type ProductResult } from "./product-result.js";

export type Result6 = {
  /**
   * One entry: the product panel of the card that issued the token. Same shape as Google Search and
   * AI Mode `productResults`. Only `title` is always present.
   */
  productResults: ProductResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const result6Properties: s.Shape<Result6> = {
  productResults: s.array(s.lazy(() => productResultInternalSchema)),
};

export const result6InternalSchema: Schema<Result6> = s.object<Result6>(result6Properties, {
  additionalProperties: s.json(),
});

export const result6Schema: Schema<Result6> = s.lazySchema(() =>
  s.object<Result6>(
    {
      ...result6Properties,
      productResults: s.array(s.lazy(() => productResultSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
