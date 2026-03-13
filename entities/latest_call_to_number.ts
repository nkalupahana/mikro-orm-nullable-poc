import { defineEntity, p } from "@mikro-orm/core";

export const LatestCallToNumber = defineEntity({
  name: "LatestCallToNumber",
  tableName: "latest_call_to_number",
  view: true,
  expression: `...`,
  properties: {
    phone: p.string().primary().unique(),
    callTime: p.datetime(),
  },
});
