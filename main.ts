/**
 * Entry for "Sorry I'm Late: the one-line excuse contest".
 *
 * The whole program is deliberately tiny: it holds one excuse,
 * checks it against the contest rules (one line, at most 160
 * characters), saves it as entry.txt, and echoes it to stdout.
 *
 * The joke is a confession most people recognise: the reply was
 * composed instantly, just never actually sent, so the sender
 * has been innocently waiting for an answer to a message that
 * only ever existed in their head.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const excuse =
  "Sorry I'm late, I answered this in my head immediately and have been waiting for your reply ever since.";

const MAX_LENGTH = 160;

function checkRules(text: string): string {
  const trimmed = text.trim();
  if (trimmed !== text || text.length === 0) {
    throw new Error("excuse must be non-empty with no stray whitespace");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(`excuse is ${text.length} chars, limit is ${MAX_LENGTH}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must fit on exactly one line");
  }
  if (/https?:|www\.|@\w/.test(text)) {
    throw new Error("excuse must contain no links or handles");
  }
  return text;
}

async function run(): Promise<void> {
  const line = checkRules(excuse);
  const directory = process.env.OUTPUT_DIR ?? "/output";
  await mkdir(directory, { recursive: true });
  const destination = resolve(directory, "entry.txt");
  await writeFile(destination, `${line}\n`, "utf8");
  process.stdout.write(`${line}\n`);
}

run().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
