import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { item3Schema, type Item3 } from "./item3.js";

/**
 * Google's events block: a carousel of event cards (e.g. "events in new york this weekend"), or a
 * list of ticket offers on an artist's queries and in the panel of a venue or a landmark. The field
 * is omitted from `result` when the SERP has no events block.
 */
export type Events = {
  /**
   * `true` if the block is open on the page. `false` when it is in a closed section that the user
   * opens with a tap
   */
  expanded: boolean;
  /**
   * The events, in page order, including the ones the user sees when scrolling the carousel or
   * under "More". Dates, times and prices are text as shown, in the language of the SERP. A card
   * has a `title` and a `kgmid` and no `tickets`. A tour date has no `title`. A list row has no
   * `description`. Fields other than `position` are present only when Google shows them.
   */
  items: Item3[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventsSchema: Schema<Events> = s.object<Events>(
  {
    expanded: s.boolean(),
    items: s.array(s.lazy(() => item3Schema)),
  },
  { additionalProperties: s.json() },
);
