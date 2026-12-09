import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Sitelink1 = {
  /** Sitelink landing page */
  url: string;
  /** Sitelink title */
  title?: string;
  /** Text under the sitelink title. Omitted when Bing shows none */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sitelink1Properties: s.Shape<Sitelink1> = {
  url: s.string(),
  title: s.optional(s.string()),
  description: s.optional(s.string()),
};

export const sitelink1InternalSchema: Schema<Sitelink1> = s.object<Sitelink1>(sitelink1Properties, {
  additionalProperties: s.json(),
});

export const sitelink1Schema: Schema<Sitelink1> = s.lazySchema(() =>
  s.object<Sitelink1>(
    {
      ...sitelink1Properties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
