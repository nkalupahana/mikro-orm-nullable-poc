import { defineEntity, p } from "@mikro-orm/core";

export const EarliestCallToNumber = defineEntity({
  name: "EarliestCallToNumber",
  tableName: "earliest_call_to_number",
  view: true,
  expression: `...`,
  properties: {
    phone: p.string().primary().unique(),
    callTime: p.datetime(),
  },
});
