import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The control that ChatGPT shows for the question. */
export const Type2 = {
  Radio: "radio",
  Checkbox: "checkbox",
  Select: "select",
  Text: "text",
  Textarea: "textarea",
  Date: "date",
} as const;
export type Type2 = (typeof Type2)[keyof typeof Type2] | (string & {});

export const type2Schema: EnumSchema<Type2> = s.enumOf<Type2>(Type2);
