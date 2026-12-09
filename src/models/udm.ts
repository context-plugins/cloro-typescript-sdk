import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Google's results tab to search. The only accepted value is `14`, the Web tab, which lists web
 * links only. Any other value returns a `400`. Omit it for the default results page. With 'url', a
 * `udm=14` in the URL does the same.
 */
export const Udm = {
  _14: 14,
} as const;
export type Udm = (typeof Udm)[keyof typeof Udm] | (number & {});

export const udmSchema: EnumSchema<Udm> = s.enumOf<Udm>(Udm);
