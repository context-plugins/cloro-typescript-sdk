import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  googleMonitorRequest1InternalSchema,
  googleMonitorRequest1Schema,
  type GoogleMonitorRequest1,
} from "../google-monitor-request1.js";
import {
  googleMonitorRequest2InternalSchema,
  googleMonitorRequest2Schema,
  type GoogleMonitorRequest2,
} from "../google-monitor-request2.js";
import {
  googleMonitorRequest4InternalSchema,
  googleMonitorRequest4Schema,
  type GoogleMonitorRequest4,
} from "../google-monitor-request4.js";

export type GoogleMonitorRequest3 = GoogleMonitorRequest4 | GoogleMonitorRequest1 | GoogleMonitorRequest2;

export const googleMonitorRequest3InternalSchema: Schema<GoogleMonitorRequest3> = s.of<GoogleMonitorRequest3>(
  s.union([
    s.lazy(() => googleMonitorRequest4InternalSchema),
    s.lazy(() => googleMonitorRequest1InternalSchema),
    s.lazy(() => googleMonitorRequest2InternalSchema),
  ]),
);

export const googleMonitorRequest3Schema: Schema<GoogleMonitorRequest3> = s.lazySchema(() =>
  s.of<GoogleMonitorRequest3>(
    s.union([
      s.lazy(() => googleMonitorRequest4Schema),
      s.lazy(() => googleMonitorRequest1Schema),
      s.lazy(() => googleMonitorRequest2Schema),
    ]),
  ),
);
