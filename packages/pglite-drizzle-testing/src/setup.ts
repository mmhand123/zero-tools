import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import path from "path";
import { parseArgs } from "util";
import { PGLITE_TEST_DIR_BASE } from "./consts";

export async function setupTestDb(migrationsDir: string) {
  const dbPath = path.join(migrationsDir, PGLITE_TEST_DIR_BASE);
  const pgliteDb = new PGlite(dbPath);

  const db = drizzle({ client: pgliteDb });

  await migrate(db, { migrationsFolder: migrationsDir });
}

const envMigrationsDir = process.env.PGLITE_DRIZZLE_TEST_MIGRATIONS_DIR;

const { values } = parseArgs({
  options: {
    migrationsDir: {
      type: "string",
      short: "m",
    },
  },
});

let migrationsDir: string | undefined;

if (values.migrationsDir) {
  migrationsDir = values.migrationsDir;
} else if (envMigrationsDir) {
  migrationsDir = envMigrationsDir;
}

if (!migrationsDir) {
  throw new Error(
    `Migrations directory not provided. Use -m <path>, ${process.env.PGLITE_DRIZZLE_TEST_MIGRATIONS_DIR}`,
  );
}

await setupTestDb(migrationsDir);
