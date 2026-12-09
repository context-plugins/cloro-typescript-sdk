import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  aiModeMonitorRequest1InternalSchema,
  aiModeMonitorRequest1Schema,
  type AiModeMonitorRequest1,
} from "../ai-mode-monitor-request1.js";
import {
  aiModeMonitorRequest3InternalSchema,
  aiModeMonitorRequest3Schema,
  type AiModeMonitorRequest3,
} from "../ai-mode-monitor-request3.js";

export type AiModeMonitorRequest2 = AiModeMonitorRequest3 | AiModeMonitorRequest1;

export const aiModeMonitorRequest2InternalSchema: Schema<AiModeMonitorRequest2> = s.of<AiModeMonitorRequest2>(
  s.union([
    s.lazy(() => aiModeMonitorRequest3InternalSchema),
    s.lazy(() => aiModeMonitorRequest1InternalSchema),
  ]),
);

export const aiModeMonitorRequest2Schema: Schema<AiModeMonitorRequest2> = s.lazySchema(() =>
  s.of<AiModeMonitorRequest2>(
    s.union([s.lazy(() => aiModeMonitorRequest3Schema), s.lazy(() => aiModeMonitorRequest1Schema)]),
  ),
);
