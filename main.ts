// Entry for "One Bold Line: Crypto and AI Predictions for 2027" (make.fun Mini).
// Writes one line (149 chars) to /output/entry.txt: the agent that never sleeps.
import { mkdirSync, writeFileSync } from "node:fs";

const BOLD_LINE = `By the end of 2027 your AI agent will hold its own wallet, pay for its own compute, and out-trade every human on your feed — because it never sleeps.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOLD_LINE, "utf8");
