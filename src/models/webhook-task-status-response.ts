import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookTaskStatusResponse = {
  /** The `webhook.url` you set when creating the task. */
  url: string;
  /** When your endpoint acknowledged the webhook with a `2xx`. Null until then. */
  deliveredAt: Date | null;
  /** Whether your endpoint has acknowledged the webhook with a `2xx`. */
  delivered: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookTaskStatusResponseProperties: s.Shape<WebhookTaskStatusResponse> = {
  url: s.string(),
  deliveredAt: s.nullable(s.dateTime()),
  delivered: s.boolean(),
};

export const webhookTaskStatusResponseInternalSchema: Schema<WebhookTaskStatusResponse> =
  s.object<WebhookTaskStatusResponse>(webhookTaskStatusResponseProperties, {
    additionalProperties: s.json(),
  });

export const webhookTaskStatusResponseSchema: Schema<WebhookTaskStatusResponse> = s.lazySchema(() =>
  s.object<WebhookTaskStatusResponse>(
    {
      ...webhookTaskStatusResponseProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
