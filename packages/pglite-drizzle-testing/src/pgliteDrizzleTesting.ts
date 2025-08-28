import { PGLITE_TEST_DIR_BASE } from "./consts";
import path from "path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle, PgliteDatabase } from "drizzle-orm/pglite";
import { sql } from "drizzle-orm";

interface PGLiteDrizzleTestingOptions {
  /** Absolute or relative path to the drizzle migrations directory */
  migrationsDir: string;
}

export class PGLiteDrizzleTesting {
  migrationsDir: string;
  dbDir: string;
  private rawDb: PGlite;
  db: PgliteDatabase<Record<string, never>> & {
    $client: PGlite;
  };

  constructor({ migrationsDir }: PGLiteDrizzleTestingOptions) {
    this.migrationsDir = migrationsDir;
    this.dbDir = path.join(migrationsDir, PGLITE_TEST_DIR_BASE);

    this.rawDb = new PGlite(this.dbDir);
    this.db = drizzle({ client: this.rawDb });
  }

  async startTransaction() {
    await this.db.execute(sql.raw("BEGIN;"));
  }

  async rollbackTransaction() {
    await this.db.execute(sql.raw("ROLLBACK;"));
  }

  async cleanup() {
    await this.rawDb.close();
  }
}
