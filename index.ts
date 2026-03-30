import { MikroORM } from "@mikro-orm/core";
import { SqliteDriver } from "@mikro-orm/sqlite";
import { VerifyListEntry } from "./entities/verify_list_entry";
import { LatestCallToNumber } from "./entities/latest_call_to_number";
import { EarliestCallToNumber } from "./entities/earliest_call_to_number";

const orm = await MikroORM.init({
  driver: SqliteDriver,
  entities: [VerifyListEntry, LatestCallToNumber, EarliestCallToNumber],
});

const kysely = orm.em.getKysely({
  tableNamingStrategy: "entity",
  columnNamingStrategy: "property",
  processOnCreateHooks: true,
  processOnUpdateHooks: true,
  convertValues: true,
});

// Selecting from an entity that was exported
// directly from defineEntity works...
kysely.selectFrom("EarliestCallToNumber");

// but it won't work if you use a class that extends the entity
// (see type error)
kysely.selectFrom("VerifyListEntry");
