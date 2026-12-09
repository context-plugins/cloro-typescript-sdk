import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expandedSchema, type Expanded } from "./expanded.js";
import { inlineSchema, type Inline } from "./inline.js";

/** Sitelinks displayed under the main result. Present only when Google shows them. */
export type Sitelinks = {
  /** A row of links under the result, or link cards on mobile */
  inline?: Inline[];
  /** Larger links under the result, each with a snippet. Desktop only */
  expanded?: Expanded[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sitelinksSchema: Schema<Sitelinks> = s.object<Sitelinks>(
  {
    inline: s.optional(s.array(s.lazy(() => inlineSchema))),
    expanded: s.optional(s.array(s.lazy(() => expandedSchema))),
  },
  { additionalProperties: s.json() },
);
