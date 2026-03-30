import { defineEntity, type InferEntity, p } from "@mikro-orm/core";
import { LatestCallToNumber } from "./latest_call_to_number";
import { EarliestCallToNumber } from "./earliest_call_to_number";

const VerifyListEntrySchema = defineEntity({
  name: "VerifyListEntry",
  properties: {
    id: p.integer().primary(),
    name: p.string(),
    phone: p.string(),
    standardNullable: p.datetime().nullable(),
    earliestCallToNumber: p
      .manyToOne(EarliestCallToNumber)
      .formula((cols) => cols.phone)
      .$type<InferEntity<typeof EarliestCallToNumber> | null>(),
    latestCallToNumber: p
      .manyToOne(LatestCallToNumber)
      .formula((cols) => cols.phone)
      .nullable(),
  },
});

export class VerifyListEntry extends VerifyListEntrySchema.class {}
VerifyListEntrySchema.setClass(VerifyListEntry);
