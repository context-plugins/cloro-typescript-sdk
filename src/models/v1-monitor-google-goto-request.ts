import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1MonitorGoogleGotoRequest = {
  /** URL to receive the webhook POST request when the task completes. */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1MonitorGoogleGotoRequestProperties: s.Shape<V1MonitorGoogleGotoRequest> = {
  url: s.string(),
};

export const v1MonitorGoogleGotoRequestInternalSchema: Schema<V1MonitorGoogleGotoRequest> =
  s.object<V1MonitorGoogleGotoRequest>(v1MonitorGoogleGotoRequestProperties, {
    additionalProperties: s.json(),
  });

export const v1MonitorGoogleGotoRequestSchema: Schema<V1MonitorGoogleGotoRequest> = s.lazySchema(() =>
  s.object<V1MonitorGoogleGotoRequest>(
    {
      ...v1MonitorGoogleGotoRequestProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
