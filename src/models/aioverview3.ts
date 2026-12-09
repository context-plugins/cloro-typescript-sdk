import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Aioverview3 = {
  /**
   * Include the AI Overview formatted as Markdown in `result.aioverview.markdown`. Only `true`
   * turns it on.
   *
   * @default false
   */
  markdown?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aioverview3Schema: Schema<Aioverview3> = s.object<Aioverview3>(
  {
    markdown: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
