import { beforeEach, afterAll, afterEach } from "bun:test";
import { PGLiteDrizzleTesting } from "./pgliteDrizzleTesting";

export function autoload(migrationsDir: string) {
  const testDb = new PGLiteDrizzleTesting({ migrationsDir });

  afterAll(async () => {
    await testDb.cleanup();
  });

  beforeEach(async () => {
    await testDb.startTransaction();
  });

  afterEach(async () => {
    await testDb.rollbackTransaction();
  });

  return testDb;
}
