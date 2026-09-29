#!/usr/bin/env node
// PreToolUse guard: blocks git/gh commands that would put an AI name into git history
// (commit messages, PR titles/bodies, branch or tag names, author identity).
// Exit code 2 = block the tool call and show stderr to the model.
import { readFileSync } from "node:fs";

let input = {};
try {
  input = JSON.parse(readFileSync(0, "utf8") || "{}");
} catch {
  process.exit(0);
}

const command = String(input?.tool_input?.command ?? "");
const touchesGit =
  /\bgit\s+(commit|tag|checkout\s+-b|switch\s+-c|branch|config\s+user\.)|\bgh\s+pr\s+(create|edit)/i.test(command);
if (!touchesGit) process.exit(0);

// Allowed mentions: the tool's own config paths, which legitimately appear in `git add`.
const scrubbed = command.replace(/\.claude\b|CLAUDE\.md|AGENTS\.md|\.agents\b/gi, "");

const forbidden = [
  /co-authored-by/i,
  /generated (with|by)/i,
  /🤖/u,
  /\bclaude\b/i,
  /\banthropic\b/i,
  /\b(opus|sonnet|haiku|fable)\b/i,
  /\b(chat)?gpt(-?\d)?\b/i,
  /\bopenai\b/i,
  /\bcopilot\b/i,
  /\bgemini\b/i,
  /\bcursor\b/i,
  /\bcodex\b/i,
  /\bwindsurf\b/i,
  /\bai[- ]generated\b/i,
];

const hit = forbidden.find((re) => re.test(scrubbed));
if (hit) {
  process.stderr.write(
    `Blocked by project policy: git metadata must not mention any AI tool or model (matched ${hit}).\n` +
      "Remove Co-Authored-By / 'Generated with' lines and AI names from the message, branch, tag or PR text, then retry.\n",
  );
  process.exit(2);
}
process.exit(0);
