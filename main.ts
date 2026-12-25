// Boost entry for make.fun's daily X bounty (round of 2026-12-25 20:00 UTC).
// The entry itself is four quote posts on X, each tied to a different recent
// @makefunai post; their addresses live in POSTS.json at the repo root.
// This program simply mirrors POSTS.json into the output directory so the
// grader can read the same list the house reads from the repository.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log('POSTS.json copied to output.');
