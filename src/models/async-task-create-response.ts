import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { creditsSchema, type Credits } from "./credits.js";
import { taskInternalSchema, taskSchema, type Task } from "./task.js";

export type AsyncTaskCreateResponse = {
  success: boolean;
  task: Task;
  credits: Credits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const asyncTaskCreateResponseProperties: s.Shape<AsyncTaskCreateResponse> = {
  success: s.boolean(),
  task: taskInternalSchema,
  credits: creditsSchema,
};

export const asyncTaskCreateResponseInternalSchema: Schema<AsyncTaskCreateResponse> =
  s.object<AsyncTaskCreateResponse>(asyncTaskCreateResponseProperties, { additionalProperties: s.json() });

export const asyncTaskCreateResponseSchema: Schema<AsyncTaskCreateResponse> = s.lazySchema(() =>
  s.object<AsyncTaskCreateResponse>(
    {
      ...asyncTaskCreateResponseProperties,
      task: taskSchema,
    },
    { additionalProperties: s.json() },
  ),
);
