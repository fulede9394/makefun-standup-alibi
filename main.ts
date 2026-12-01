// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// The entry is assembled from parts so the sentence is authored here in code,
// then validated against the competition gate (1-180 chars, non-blank)
// before being written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const config = {
  // Where the grader expects the entry text.
  outputDir: process.env.OUTPUT_DIR ?? "/output",
  fileName: "entry.txt",
  gateMinChars: 1,
  gateMaxChars: 180,
};

// Sentence parts, joined in order. The joke: the coffee machine — the one
// appliance a standup-misser needs most — goes on strike over sleep habits.
const opening = "I missed standup because";
const culprit = "my coffee machine";
const grievance = "filed a formal complaint about my sleep schedule";
const payoff = "and refused to brew until I apologized";

function buildExcuse(): string {
  return [opening, culprit, grievance, payoff].join(" ") + ".";
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Guard: the line must actually be an excuse for missing standup.
  if (!text.toLowerCase().includes("standup")) {
    throw new Error("entry must mention the standup it missed");
  }
  if (text.length < config.gateMinChars || text.length > config.gateMaxChars) {
    throw new Error(
      `entry is ${text.length} chars, gate requires ${config.gateMinChars}-${config.gateMaxChars}`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

const excuse = buildExcuse();
validate(excuse);
mkdirSync(config.outputDir, { recursive: true });
writeFileSync(join(config.outputDir, config.fileName), excuse, "utf8");
console.log(`Wrote ${excuse.length} chars to ${join(config.outputDir, config.fileName)}`);
console.log(excuse);
