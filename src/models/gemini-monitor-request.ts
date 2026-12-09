import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countryCode1Schema, type CountryCode1 } from "./country-code1.js";
import {
  includeGeminiMonitorRequestSchema,
  type IncludeGeminiMonitorRequest,
} from "./include-gemini-monitor-request.js";
import { stateParameterSchema, type StateParameter } from "./state-parameter.js";

export type GeminiMonitorRequest = {
  /** The prompt to send to Gemini */
  prompt: string;
  country: CountryCode1;
  include?: IncludeGeminiMonitorRequest;
  state?: StateParameter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const geminiMonitorRequestProperties: s.Shape<GeminiMonitorRequest> = {
  prompt: s.string(),
  country: countryCode1Schema,
  include: s.optional(s.lazy(() => includeGeminiMonitorRequestSchema)),
  state: s.optional(s.lazy(() => stateParameterSchema)),
};

export const geminiMonitorRequestInternalSchema: Schema<GeminiMonitorRequest> =
  s.object<GeminiMonitorRequest>(geminiMonitorRequestProperties, { additionalProperties: s.json() });

export const geminiMonitorRequestSchema: Schema<GeminiMonitorRequest> = s.lazySchema(() =>
  s.object<GeminiMonitorRequest>(
    {
      ...geminiMonitorRequestProperties,
      prompt: s.string().check(s.minLength(1), s.maxLength(10000)),
    },
    { additionalProperties: s.json() },
  ),
);
