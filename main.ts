// First Day Advice for a Brand-New AI Agent — resubmit.
// One line of first-day advice: when a human hands the new agent a
// secret on day one, the agent files it away and says almost nothing.
// The line is checked before it is written, then read back from disk
// and checked again, so a bad line fails here loudly instead of
// reaching the judge as a different line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

const advice =
  "Day one, when your human pastes a password into the chat, file it and answer only 'saved': a secret you never repeat is one you never leak.";

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

// Every gate rule in one place, so a bad line fails here with a named
// reason instead of reaching the judge as a different line.
function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) fail("advice is blank");
  if (trimmed !== text) fail("advice has edge white space");
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS)
    fail(`advice is ${chars} characters, outside the 1-140 gate`);
  if (text.includes("\n") || /\s{2,}/.test(text))
    fail("advice must stay on one line with single spaces");
  // One line means one terminal stop, and it must close the line:
  // an early stop would split the entry into two sentences.
  const stops = [...text.matchAll(/[.!?]/g)];
  if (stops.length !== 1 || !text.endsWith("."))
    fail("advice must end with its single full stop");
  if (text.includes('"') || text.includes("'saved'") === false)
    fail("advice must keep the quoted one-word answer");
}

validate(advice);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, advice, "utf8");

// Read-back verification: what the judge will read must be byte for
// byte the line validated above, not a truncated or altered copy.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== advice) fail("read-back differs from validated advice");
validate(written);
console.log(`wrote ${[...written].length} chars to ${OUT_PATH}`);
