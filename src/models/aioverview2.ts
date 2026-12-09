import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Include Google AI Overview in the response. `true`, `{}` and `{"markdown": false}` return the AI
 * Overview without `markdown`. Send `{"markdown": true}` to also get `result.aioverview.markdown`.
 * Paid add-on: one flat +2 credits covers `aioverview` and `paaAioverview`, alone or together
 * ([pricing](/guides/providers#google-search-multi-page-pricing)).
 */
export type Aioverview2 = {
  /**
   * Include AI Overview formatted as markdown in `result.aioverview.markdown`. Only `true` turns it
   * on.
   *
   * @default false
   */
  markdown?: boolean;
  /**
   * Expand the AI Overview in the `include.html` page, as if **Show more** were clicked. Desktop
   * only: on phones, Show more opens AI Mode. `result.aioverview` holds the full answer with or
   * without the flag.
   *
   * @default false
   */
  expand?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aioverview2Schema: Schema<Aioverview2> = s.object<Aioverview2>(
  {
    markdown: s.defaulted(s.boolean(), false),
    expand: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
