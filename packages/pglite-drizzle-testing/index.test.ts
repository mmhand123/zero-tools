import { describe, expect, test } from "bun:test";
import { usersTable } from "./src/schema/schema";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import path from "path";
import { autoload } from "./src/autoload";

function __dirnameFromMeta(meta: ImportMeta): string {
  return dirname(fileURLToPath(meta.url));
}

const migrationsDir = path.join(__dirnameFromMeta(import.meta), "./drizzle");

describe("pglite-testing", () => {
  const testDb = autoload(migrationsDir);

  test("basic user query", async () => {
    const user: typeof usersTable.$inferInsert = {
      name: "Matthew Hand",
      age: 30,
      email: "matthew@example.com",
    };

    await testDb.db.insert(usersTable).values([user]);

    const users = await testDb.db.select().from(usersTable);

    expect(users[0]?.name).toEqual("Matthew Hand");
    expect(users[0]?.age).toEqual(30);
    expect(users[0]?.email).toEqual("matthew@example.com");
    expect(users[0]?.id).toBeDefined();
  });

  test("can't read data from other tests", async () => {
    const users = await testDb.db.select().from(usersTable);

    expect(users).toEqual([]);
    expect(users[0]).toBeUndefined();
  });
});
