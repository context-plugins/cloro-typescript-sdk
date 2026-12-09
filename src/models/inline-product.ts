import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productWithDescriptionSchema, type ProductWithDescription } from "./product-with-description.js";
import { renderAsSchema, type RenderAs } from "./render-as.js";

/**
 * Inline product reference that appeared in the response text, or a product card of a gpt-6 answer,
 * including pricing and offers
 */
export type InlineProduct = {
  product?: ProductWithDescription;
  renderAs?: RenderAs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineProductSchema: Schema<InlineProduct> = s.object<InlineProduct>(
  {
    product: s.optional(s.lazy(() => productWithDescriptionSchema)),
    renderAs: s.optional(s.lazy(() => renderAsSchema)),
    _keysMap: {
      renderAs: "render_as",
    },
  },
  { additionalProperties: s.json() },
);
