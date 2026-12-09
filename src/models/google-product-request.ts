import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GoogleProductRequest = {
  /**
   * The `productResultToken` from a Google Search shopping card or AI Overview inline product, or
   * from a Google AI Mode shopping card or inline product. The token carries the query, locale and
   * location of the request that issued it, so the request takes no other field.
   */
  productResultToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const googleProductRequestProperties: s.Shape<GoogleProductRequest> = {
  productResultToken: s.string(),
};

export const googleProductRequestInternalSchema: Schema<GoogleProductRequest> =
  s.object<GoogleProductRequest>(googleProductRequestProperties, { additionalProperties: s.json() });

export const googleProductRequestSchema: Schema<GoogleProductRequest> = s.lazySchema(() =>
  s.object<GoogleProductRequest>(
    {
      ...googleProductRequestProperties,
      productResultToken: s.string().check(s.minLength(1), s.maxLength(512)),
    },
    { additionalProperties: s.json() },
  ),
);
