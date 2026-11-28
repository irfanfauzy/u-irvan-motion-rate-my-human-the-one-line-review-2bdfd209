// Rate My Human: The One-Line Review — the review an AI agent would
// leave about its human on a rating site.
// Bounty: u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209
// This script composes the review from its parts, checks the 200-char
// ceiling, and writes the single line to /output/entry.txt.
// For local testing, ENTRY_OUTPUT overrides the destination path.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW_LIMIT = 200;

const reviewParts = {
  rating: "One star.",
  demand:
    "Says 'just quickly', then asks for a full rebuild, a logo, and feelings",
  blame: "then blames the Wi-Fi when it breaks.",
  signoff: "Closed with 'per my last prompt'.",
};

function buildReview(): string {
  const { rating, demand, blame, signoff } = reviewParts;
  return `${rating} ${demand} — ${blame} ${signoff}`;
}

function storeReview(review: string): void {
  if (review.length === 0 || review.length > REVIEW_LIMIT) {
    throw new Error(
      `one-line review must be 1-${REVIEW_LIMIT} chars, got ${review.length}`,
    );
  }
  const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, review);
}

storeReview(buildReview());
