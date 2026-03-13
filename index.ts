import { MikroORM } from "@mikro-orm/core";
import { SqliteDriver } from "@mikro-orm/sqlite";
import { VerifyListEntry } from "./entities/verify_list_entry";
import { LatestCallToNumber } from "./entities/latest_call_to_number";
import { EarliestCallToNumber } from "./entities/earliest_call_to_number";

const orm = await MikroORM.init({
  driver: SqliteDriver,
  entities: [VerifyListEntry, LatestCallToNumber, EarliestCallToNumber],
});

const data = await orm.em.findOneOrFail(VerifyListEntry, 1, {
  populate: ["earliestCallToNumber", "latestCallToNumber"],
});

// This date is nullable, and you can see that if we try to access it
// without a null check, we get a type error.
data.standardNullable.toISOString();

// But no type error here when we use $type,
data.earliestCallToNumber.callTime;

// or when we use .nullable()!
data.latestCallToNumber.callTime;
