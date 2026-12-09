import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Source3 = {
  /** 1-based position of the source in this array */
  position: number;
  /** Title of the source page. Can be an empty string. */
  label: string;
  /** URL of the source page */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const source3Schema: Schema<Source3> = s.object<Source3>(
  {
    position: s.int(),
    label: s.string(),
    url: s.string(),
  },
  { additionalProperties: s.json() },
);
