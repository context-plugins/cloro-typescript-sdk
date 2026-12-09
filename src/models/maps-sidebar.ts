import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { photoSchema, type Photo } from "./photo.js";
import { sectionSchema, type Section } from "./section.js";

export type MapsSidebar = {
  /** Same value as the `id` of the place in `result.map` */
  id: string;
  /** Place name */
  name: string;
  /** Same value as the `position` of the place in `result.map` */
  position: number;
  /** Intro paragraph of the profile, in Markdown */
  summary: string;
  /** Sections of the profile, in display order. The titles change with the place category. */
  sections: Section[];
  /** Photos shown in the profile */
  photos: Photo[];
  /** Google Maps directions link */
  directionsUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mapsSidebarSchema: Schema<MapsSidebar> = s.object<MapsSidebar>(
  {
    id: s.string(),
    name: s.string(),
    position: s.int(),
    summary: s.string(),
    sections: s.array(s.lazy(() => sectionSchema)),
    photos: s.array(s.lazy(() => photoSchema)),
    directionsUrl: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
