import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Optional flags for including additional response formats */
export type Include7 = {
  /** Include a URL to the page that Meta AI drew for the answer @default false */
  html?: boolean;
  /**
   * Include the answer formatted in Markdown in the result. `result.markdown` is returned only when
   * this is `true`.
   *
   * @default false
   */
  markdown?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const include7Schema: Schema<Include7> = s.object<Include7>(
  {
    html: s.defaulted(s.boolean(), false),
    markdown: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
