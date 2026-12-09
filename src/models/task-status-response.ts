import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { creditsSchema, type Credits } from "./credits.js";
import { taskInternalSchema, taskSchema, type Task } from "./task.js";
import {
  webhookTaskStatusResponseInternalSchema,
  webhookTaskStatusResponseSchema,
  type WebhookTaskStatusResponse,
} from "./webhook-task-status-response.js";

export type TaskStatusResponse = {
  task: Task;
  credits: Credits;
  webhook?: WebhookTaskStatusResponse;
  /**
   * Present only when the task is `COMPLETED` or `FAILED`. For a `COMPLETED` task it is the
   * provider's result; for a `FAILED` task it is the error, `{ "error": { "code", "message",
   * "details" } }`, with `details` only when there is extra context.
   */
  response?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taskStatusResponseProperties: s.Shape<TaskStatusResponse> = {
  task: taskInternalSchema,
  credits: creditsSchema,
  webhook: s.optional(s.lazy(() => webhookTaskStatusResponseInternalSchema)),
  response: s.optional(s.record(s.string(), s.unknown())),
};

export const taskStatusResponseInternalSchema: Schema<TaskStatusResponse> = s.object<TaskStatusResponse>(
  taskStatusResponseProperties,
  { additionalProperties: s.json() },
);

export const taskStatusResponseSchema: Schema<TaskStatusResponse> = s.lazySchema(() =>
  s.object<TaskStatusResponse>(
    {
      ...taskStatusResponseProperties,
      task: taskSchema,
      webhook: s.optional(s.lazy(() => webhookTaskStatusResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
