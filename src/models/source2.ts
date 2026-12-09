import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Source2 = {
  /** 1-based position of the source in this array */
  position: number;
  /** Title of the source page */
  label: string;
  /** URL of the source page */
  url: string;
  /** Snippet that Bing shows for the source. `null` when Bing shows none. */
  description: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const source2Schema: Schema<Source2> = s.object<Source2>(
  {
    position: s.int(),
    label: s.string(),
    url: s.string(),
    description: s.nullable(s.string()),
  },
  { additionalProperties: s.json() },
);
