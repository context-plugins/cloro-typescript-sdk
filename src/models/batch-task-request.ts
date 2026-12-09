import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskTypeSchema, type TaskType } from "./task-type.js";
import {
  webhookBatchTaskRequestInternalSchema,
  webhookBatchTaskRequestSchema,
  type WebhookBatchTaskRequest,
} from "./webhook-batch-task-request.js";

export type BatchTaskRequest = {
  taskType: TaskType;
  /**
   * The provider's request body, validated against the same schema as its sync endpoint (for
   * example `ChatGPTMonitorRequest`). That makes `country` required here too, or `gl` on the Google
   * endpoints. For `GOOGLE_PRODUCT`, send only `productResultToken`.
   */
  payload: Record<string, unknown>;
  /** Task priority level (1-10). Higher numbers are processed first. Defaults to 1. @default 1 */
  priority?: number;
  /** Unique string to prevent duplicate task creation. Must be unique across your account. */
  idempotencyKey?: string;
  webhook?: WebhookBatchTaskRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const batchTaskRequestProperties: s.Shape<BatchTaskRequest> = {
  taskType: taskTypeSchema,
  payload: s.record(s.string(), s.unknown()),
  priority: s.defaulted(s.int(), 1),
  idempotencyKey: s.optional(s.string()),
  webhook: s.optional(s.lazy(() => webhookBatchTaskRequestInternalSchema)),
};

export const batchTaskRequestInternalSchema: Schema<BatchTaskRequest> = s.object<BatchTaskRequest>(
  batchTaskRequestProperties,
  { additionalProperties: s.json() },
);

export const batchTaskRequestSchema: Schema<BatchTaskRequest> = s.lazySchema(() =>
  s.object<BatchTaskRequest>(
    {
      ...batchTaskRequestProperties,
      priority: s.defaulted(s.int().check(s.gte(1), s.lte(10)), 1),
      webhook: s.optional(s.lazy(() => webhookBatchTaskRequestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
