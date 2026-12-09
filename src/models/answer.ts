import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Answer = {
  /** The text of the answer, or the excerpt of the thread, as shown */
  snippet: string;
  /** `true` when Google labels the answer "Top answer". Omitted otherwise */
  topAnswer?: boolean;
  /** The line under the answer, as shown. Omitted when there is none */
  extensions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const answerSchema: Schema<Answer> = s.object<Answer>(
  {
    snippet: s.string(),
    topAnswer: s.optional(s.boolean()),
    extensions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
