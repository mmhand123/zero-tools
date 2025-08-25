import { beforeEach, describe, expect, test } from "bun:test";
import { drizzle, PgliteDatabase } from "drizzle-orm/pglite";
import { usersTable } from "./src/schema/schema";
import { PGlite } from "@electric-sql/pglite";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { migrate } from "drizzle-orm/pglite/migrator";
import { sql } from "drizzle-orm";

function __dirnameFromMeta(meta: ImportMeta): string {
  return dirname(fileURLToPath(meta.url));
}

describe("pglite-testing", () => {
  let db: PgliteDatabase<Record<string, never>> & {
    $client: PGlite;
  };

  beforeEach(async () => {
    const raw_db = new PGlite();
    db = drizzle({ client: raw_db });

    const migrationsFolder = join(__dirnameFromMeta(import.meta), "./drizzle");
    await migrate(db, { migrationsFolder });
  });

  test("basic user query", async () => {
    await db.execute(sql.raw("BEGIN;"));
    const user: typeof usersTable.$inferInsert = {
      name: "Matthew Hand",
      age: 30,
      email: "matthew@example.com",
    };

    await db.insert(usersTable).values([user]);

    const users = await db.select().from(usersTable);

    console.log(users);

    await db.execute(sql.raw("ROLLBACK;"));

    const users2 = await db.select().from(usersTable);

    console.log(users2);
    expect(true).toBe(true);
  });
});
