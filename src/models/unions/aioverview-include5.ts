import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { aioverview3Schema, type Aioverview3 } from "../aioverview3.js";

/**
 * Include the AI Overview, Bing's AI summary at the top of the results page, as
 * `result.aioverview`. `true`, `{}` and `{"markdown": false}` return it without `markdown`. Send
 * `{"markdown": true}` to also get `result.aioverview.markdown`. Paid add-on: +2 credits
 * ([pricing](/guides/providers#provider-list-and-base-costs)).
 */
export type AioverviewInclude5 = boolean | Aioverview3;

export const aioverviewInclude5Schema: Schema<AioverviewInclude5> = s.of<AioverviewInclude5>(
  s.union([s.boolean(), s.lazy(() => aioverview3Schema)]),
);
