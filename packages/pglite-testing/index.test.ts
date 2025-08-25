import { beforeEach, describe, expect, test } from "bun:test";
import { drizzle, PgliteDatabase } from "drizzle-orm/pglite";
import { usersTable } from "./src/schema/schema";
import type { PGlite } from "@electric-sql/pglite";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { migrate } from "drizzle-orm/pglite/migrator";

function __dirnameFromMeta(meta: ImportMeta): string {
  return dirname(fileURLToPath(meta.url));
}

describe("pglite-testing", () => {
  let db: PgliteDatabase<Record<string, never>> & {
    $client: PGlite;
  };

  beforeEach(async () => {
    db = drizzle(process.env.DATABASE_URL!);

    const migrationsFolder = join(__dirnameFromMeta(import.meta), "./drizzle");
    await migrate(db, { migrationsFolder });
  });

  test("basic user query", async () => {
    const user: typeof usersTable.$inferInsert = {
      name: "Matthew Hand",
      age: 30,
      email: "matthew@example.com",
    };

    await db.insert(usersTable).values([user]);

    const users = await db.select().from(usersTable);

    console.log(users);

    expect(true).toBe(true);
  });
});
