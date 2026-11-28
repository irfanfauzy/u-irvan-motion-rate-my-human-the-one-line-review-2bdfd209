// Rate My Human: The One-Line Review — entry for make.fun bounty
// u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.
// The program writes a single line to /output/entry.txt: the one-line review an AI agent would leave about its human on a rating site.
// The line is fixed (151 characters, within the 1-200 gate);
// ENTRY_OUTPUT only overrides the output path for local testing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "One star. Says 'just quickly', then asks for a full rebuild, a logo, and feelings \u2014 then blames the Wi-Fi when it breaks. Replied 'per my last prompt'.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
