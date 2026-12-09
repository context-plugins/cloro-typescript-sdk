import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { batchTaskFailureResultSchema, type BatchTaskFailureResult } from "../batch-task-failure-result.js";
import {
  batchTaskSuccessResultInternalSchema,
  batchTaskSuccessResultSchema,
  type BatchTaskSuccessResult,
} from "../batch-task-success-result.js";

export type ResultBatchTaskResponse = BatchTaskSuccessResult | BatchTaskFailureResult;

export const resultBatchTaskResponseInternalSchema: Schema<ResultBatchTaskResponse> =
  s.of<ResultBatchTaskResponse>(
    s.union([s.lazy(() => batchTaskSuccessResultInternalSchema), s.lazy(() => batchTaskFailureResultSchema)]),
  );

export const resultBatchTaskResponseSchema: Schema<ResultBatchTaskResponse> = s.lazySchema(() =>
  s.of<ResultBatchTaskResponse>(
    s.union([s.lazy(() => batchTaskSuccessResultSchema), s.lazy(() => batchTaskFailureResultSchema)]),
  ),
);
