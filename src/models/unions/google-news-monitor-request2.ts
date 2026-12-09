import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  googleNewsMonitorRequest1InternalSchema,
  googleNewsMonitorRequest1Schema,
  type GoogleNewsMonitorRequest1,
} from "../google-news-monitor-request1.js";
import {
  googleNewsMonitorRequest3InternalSchema,
  googleNewsMonitorRequest3Schema,
  type GoogleNewsMonitorRequest3,
} from "../google-news-monitor-request3.js";

export type GoogleNewsMonitorRequest2 = GoogleNewsMonitorRequest3 | GoogleNewsMonitorRequest1;

export const googleNewsMonitorRequest2InternalSchema: Schema<GoogleNewsMonitorRequest2> =
  s.of<GoogleNewsMonitorRequest2>(
    s.union([
      s.lazy(() => googleNewsMonitorRequest3InternalSchema),
      s.lazy(() => googleNewsMonitorRequest1InternalSchema),
    ]),
  );

export const googleNewsMonitorRequest2Schema: Schema<GoogleNewsMonitorRequest2> = s.lazySchema(() =>
  s.of<GoogleNewsMonitorRequest2>(
    s.union([s.lazy(() => googleNewsMonitorRequest3Schema), s.lazy(() => googleNewsMonitorRequest1Schema)]),
  ),
);
