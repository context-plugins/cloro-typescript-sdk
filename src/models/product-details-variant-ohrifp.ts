import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rationaleSchema, type Rationale } from "./rationale.js";
import { reviewsSchema, type Reviews } from "./reviews.js";

export type ProductDetailsVariantOhrifp = {
  rationale?: Rationale;
  reviews?: Reviews;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productDetailsVariantOhrifpSchema: Schema<ProductDetailsVariantOhrifp> =
  s.object<ProductDetailsVariantOhrifp>(
    {
      rationale: s.optional(s.lazy(() => rationaleSchema)),
      reviews: s.optional(s.lazy(() => reviewsSchema)),
    },
    { additionalProperties: s.json() },
  );
