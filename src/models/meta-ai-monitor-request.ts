import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countryCode7Schema, type CountryCode7 } from "./country-code7.js";
import {
  includeMetaAiMonitorRequestSchema,
  type IncludeMetaAiMonitorRequest,
} from "./include-meta-ai-monitor-request.js";
import { stateParameterSchema, type StateParameter } from "./state-parameter.js";

export type MetaAiMonitorRequest = {
  /** The prompt to send to Meta AI, up to 10,000 characters. */
  prompt: string;
  country: CountryCode7;
  state?: StateParameter;
  include?: IncludeMetaAiMonitorRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metaAiMonitorRequestProperties: s.Shape<MetaAiMonitorRequest> = {
  prompt: s.string(),
  country: countryCode7Schema,
  state: s.optional(s.lazy(() => stateParameterSchema)),
  include: s.optional(s.lazy(() => includeMetaAiMonitorRequestSchema)),
};

export const metaAiMonitorRequestInternalSchema: Schema<MetaAiMonitorRequest> =
  s.object<MetaAiMonitorRequest>(metaAiMonitorRequestProperties, { additionalProperties: s.json() });

export const metaAiMonitorRequestSchema: Schema<MetaAiMonitorRequest> = s.lazySchema(() =>
  s.object<MetaAiMonitorRequest>(
    {
      ...metaAiMonitorRequestProperties,
      prompt: s.string().check(s.minLength(1), s.maxLength(10000)),
    },
    { additionalProperties: s.json() },
  ),
);
