import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookBatchTaskRequest = {
  /** URL to receive the webhook POST request when the task completes. */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookBatchTaskRequestProperties: s.Shape<WebhookBatchTaskRequest> = {
  url: s.string(),
};

export const webhookBatchTaskRequestInternalSchema: Schema<WebhookBatchTaskRequest> =
  s.object<WebhookBatchTaskRequest>(webhookBatchTaskRequestProperties, { additionalProperties: s.json() });

export const webhookBatchTaskRequestSchema: Schema<WebhookBatchTaskRequest> = s.lazySchema(() =>
  s.object<WebhookBatchTaskRequest>(
    {
      ...webhookBatchTaskRequestProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
