/**
 * Run YMAL validation with URL as CLI argument.
 * Usage: npx ts-node scripts/run-ymal-validation.ts <url>
 * Example: npx ts-node scripts/run-ymal-validation.ts https://www.hbomax.com/shows/ballers/94dd6aeb-8b3b-4fbb-9287-5d2711786e9d
 */

import { runYmalValidation } from '../src/lib/ymal-validation';

const url = process.argv[2];
if (!url) {
  process.stderr.write('Usage: npx ts-node scripts/run-ymal-validation.ts <url>\n');
  process.exit(1);
}

runYmalValidation(url).then((result) => {
  process.stdout.write(result + '\n');
  process.exit(result === 'Pass' ? 0 : 1);
});
