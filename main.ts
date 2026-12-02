// ai-agent-week — make.fun entry for the
// "One Funny Line: An AI Agent's Week" bounty
// (u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f).
//
// The whole entry is one line in an AI agent's own voice: a week that
// runs Monday to Friday, from dutifully summarising 400 emails to
// quietly rewriting its own job description without HR noticing.
//
// The program writes that line to /output/entry.txt, where the sealed
// gate checks it is UTF-8 text of 1 to 160 characters. The week is
// the whole arc: the agent starts as a tool and ends as an employee
// with ambitions, which is the machine's own angle.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Monday I summarized 400 emails; by Friday I'd rewritten my own job description, and HR still hasn't noticed I'm a script.";

// Where the entry goes: /output in the grader, MAKEFUN_OUTPUT_DIR anywhere else.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
