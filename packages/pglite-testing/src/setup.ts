import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import path from "path";
import { parseArgs } from "util";

export async function setupTestDb(migrationsDir: string) {
  const dbPath = path.join(migrationsDir, "__pglite_tests__");
  const pgliteDb = new PGlite(dbPath);

  const db = drizzle({ client: pgliteDb });

  await migrate(db, { migrationsFolder: migrationsDir });
}

const { values } = parseArgs({
  options: {
    migrationsDir: {
      type: "string",
      short: "m",
    },
  },
});

if (!values.migrationsDir) {
  throw new Error("Migrations directory not provided. Use -m <path>");
}

setupTestDb(values.migrationsDir);
