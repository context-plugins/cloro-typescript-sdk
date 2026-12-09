import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CtaLink = {
  label: string;
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ctaLinkSchema: Schema<CtaLink> = s.object<CtaLink>(
  {
    label: s.string(),
    url: s.string(),
  },
  { additionalProperties: s.json() },
);
