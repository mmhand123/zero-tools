import { beforeEach, describe, expect, test } from "bun:test";
import { drizzle, PgliteDatabase } from "drizzle-orm/pglite";
import { usersTable } from "./src/schema/schema";
import { PGlite } from "@electric-sql/pglite";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { sql } from "drizzle-orm";
import path from "path";

function __dirnameFromMeta(meta: ImportMeta): string {
  return dirname(fileURLToPath(meta.url));
}

describe("pglite-testing", () => {
  let db: PgliteDatabase<Record<string, never>> & {
    $client: PGlite;
  };

  beforeEach(async () => {
    const raw_db = new PGlite(
      path.join(__dirnameFromMeta(import.meta), "./drizzle/pglite"),
    );
    db = drizzle({ client: raw_db });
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

    expect(users[0]?.name).toEqual("Matthew Hand");
    expect(users[0]?.age).toEqual(30);
    expect(users[0]?.email).toEqual("matthew@example.com");
    expect(users[0]?.id).toBeDefined();

    await db.execute(sql.raw("ROLLBACK;"));

    const users2 = await db.select().from(usersTable);

    console.log(users2);
    expect(users2).toEqual([]);
  });
});
