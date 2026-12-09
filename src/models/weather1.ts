import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dailySchema, type Daily } from "./daily.js";
import { hourlySchema, type Hourly } from "./hourly.js";

/**
 * Google's weather card, on weather queries (e.g. "weather new york") and in the header of some
 * places. Each field is present only when the card shows it, and the field is omitted from `result`
 * when the SERP has no weather card.
 */
export type Weather1 = {
  /** The place the forecast is for, as shown, in the language of the SERP */
  location?: string;
  /**
   * Temperature unit (`°C` or `°F`). Absent when the card does not show it, as on most mobile cards
   */
  unit?: string;
  current?: Daily;
  /**
   * The hourly forecast, in order. On desktop, each hour names its day ("Wednesday 9:00 AM") and
   * the list covers the days of the forecast. On mobile and in the AI Overview, the list is the
   * next 24 hours, starting now ("Now", "2 AM"), and the day changes after midnight without a
   * label.
   */
  hourly?: Hourly[];
  /**
   * The daily forecast, in order, starting today. A day shows its weekday ("Thu"), not a date. Over
   * 10 days a weekday can appear two times, so read the list by position: the first item is today.
   */
  daily?: Daily[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const weather1Schema: Schema<Weather1> = s.object<Weather1>(
  {
    location: s.optional(s.string()),
    unit: s.optional(s.string()),
    current: s.optional(s.lazy(() => dailySchema)),
    hourly: s.optional(s.array(s.lazy(() => hourlySchema))),
    daily: s.optional(s.array(s.lazy(() => dailySchema))),
  },
  { additionalProperties: s.json() },
);
