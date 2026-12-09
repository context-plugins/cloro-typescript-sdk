import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AioverviewWithExpand = {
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

export const aioverviewWithExpandSchema: Schema<AioverviewWithExpand> = s.object<AioverviewWithExpand>(
  {
    markdown: s.defaulted(s.boolean(), false),
    expand: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
