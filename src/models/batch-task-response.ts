import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  summaryBatchTaskResponseSchema,
  type SummaryBatchTaskResponse,
} from "./summary-batch-task-response.js";
import {
  resultBatchTaskResponseInternalSchema,
  resultBatchTaskResponseSchema,
  type ResultBatchTaskResponse,
} from "./unions/result-batch-task-response.js";

export type BatchTaskResponse = {
  /** Always true for a successfully processed batch (individual tasks may still fail). */
  success: boolean;
  summary: SummaryBatchTaskResponse;
  /** Per-task results preserving the original input order by index. */
  results: ResultBatchTaskResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const batchTaskResponseProperties: s.Shape<BatchTaskResponse> = {
  success: s.boolean(),
  summary: summaryBatchTaskResponseSchema,
  results: s.array(s.lazy(() => resultBatchTaskResponseInternalSchema)),
};

export const batchTaskResponseInternalSchema: Schema<BatchTaskResponse> = s.object<BatchTaskResponse>(
  batchTaskResponseProperties,
  { additionalProperties: s.json() },
);

export const batchTaskResponseSchema: Schema<BatchTaskResponse> = s.lazySchema(() =>
  s.object<BatchTaskResponse>(
    {
      ...batchTaskResponseProperties,
      results: s.array(s.lazy(() => resultBatchTaskResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
