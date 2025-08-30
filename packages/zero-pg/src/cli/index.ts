import { Args, Command, Options } from "@effect/cli";
import { BunContext, BunRuntime } from "@effect/platform-bun";
import { Console, Effect } from "effect";

const command = Command.make("zero-pg", {}, () => {
  return Console.log("Hello world!!!");
});

const cli = Command.run(command, {
  name: "zero-pg",
  version: "0.0.1",
});

cli(process.argv).pipe(Effect.provide(BunContext.layer), BunRuntime.runMain);
