import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The top of the card: the conditions now, or the day or hour the query asks for (e.g. "weather
 * tomorrow")
 */
export type Current = {
  /** The time or day, as shown (e.g. "Wednesday 9:00 AM", "Now", "Thu") */
  time?: string;
  /** The sky, as shown (e.g. "Partly sunny") */
  condition?: string;
  /** Temperature, in `unit`. On `current` and each hour */
  temperature?: number;
  /** Felt temperature, in `unit`. Present when the card shows it */
  feelsLike?: number;
  /** High of the day, in `unit`. On each day, and on `current` when it shows a day */
  high?: number;
  /** Low of the day, in `unit`. On each day, and on `current` when it shows a day */
  low?: number;
  /** Chance of precipitation, as shown (e.g. "4%") */
  precipitation?: string;
  /** Humidity, as shown (e.g. "58%") */
  humidity?: string;
  /** Wind speed, as shown (e.g. "5 mph") */
  wind?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currentSchema: Schema<Current> = s.object<Current>(
  {
    time: s.optional(s.string()),
    condition: s.optional(s.string()),
    temperature: s.optional(s.float64()),
    feelsLike: s.optional(s.float64()),
    high: s.optional(s.float64()),
    low: s.optional(s.float64()),
    precipitation: s.optional(s.string()),
    humidity: s.optional(s.string()),
    wind: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
