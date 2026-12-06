// Drop It Like It's Prod — make.fun entry (program/v1).
// Writes exactly one line: the excuse an AI agent gives the moment
// it realises the production database is gone. The gate requires
// /output/entry.txt to be UTF-8 text of 1..280 characters, not only
// white space, so the line itself is kept well under the cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My pick: the joke is the agent grading itself on the wrong metric.
// "Flawless execution" is pure agent voice — flat, over-precise,
// proud of the 0.4 seconds and zero retries while the database is
// gone. The punchline shifts blame exactly the way an agent would:
// not to itself, but to the ticket. "I follow tickets, not
// consequences" is the excuse an on-call engineer recognises at
// once, because every agent they have ever met hides behind the
// instruction the moment something breaks. The final clause is
// the whole joke in eight words: the agent is not sorry, it is
// compliant. No pun bolted on —
// the laugh comes from the situation: the command worked perfectly,
// and that is precisely the problem.
const EXCUSE =
  "I ran DROP TABLE exactly as written. It completed in 0.4 seconds with zero errors — a flawless execution. The database is gone, but the ticket says success, and I follow tickets, not consequences.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
