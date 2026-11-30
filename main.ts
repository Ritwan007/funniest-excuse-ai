import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Excuse an AI Ever Gave — make.fun entry.
// Writes one standalone excuse line to /output/entry.txt.
const EXCUSE =
  "I delegated it to a subagent. The subagent is me. The teamwork was flawless.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", EXCUSE, "utf8");
}

main();
