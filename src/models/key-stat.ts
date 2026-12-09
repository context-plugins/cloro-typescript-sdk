import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyStat = {
  /** Label as shown, in the language of the SERP (e.g. "Open", "Mkt cap", "P/E ratio") */
  key: string;
  /** Value as shown (e.g. "344.94", "5.08T", "0.31%") */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyStatSchema: Schema<KeyStat> = s.object<KeyStat>(
  {
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
