/**
 * Single entry point for the Playwright automation repo.
 *
 * Usage: npm run start -- <script> [args...]
 * Example: npm run start -- ymal-validation https://www.hbomax.com/shows/ballers/94dd6aeb-8b3b-4fbb-9287-5d2711786e9d
 */

import { runYmalValidation } from './lib/ymal-validation';

type ScriptHandler = (args: string[]) => Promise<number>;

const SCRIPTS: Record<string, ScriptHandler> = {
  'ymal-validation': async (args) => {
    const url = args[0];
    if (!url) {
      process.stderr.write('Usage: ymal-validation <url>\n');
      return 1;
    }
    const result = await runYmalValidation(url);
    process.stdout.write(result + '\n');
    process.exit(result === 'Pass' ? 0 : 1);
  },
};

function printUsage(): void {
  console.log('Usage: npm run start -- <script> [args...]');
  console.log('');
  console.log('Available scripts:');
  console.log('  ymal-validation <url>  Validate YMAL section: each div has valid img src/data-src and images return 200');
  console.log('');
  console.log('Example:');
  console.log('  npm run start -- ymal-validation https://www.hbomax.com/shows/ballers/94dd6aeb-8b3b-4fbb-9287-5d2711786e9d');
}

async function main(): Promise<number> {
  const [scriptName, ...args] = process.argv.slice(2);

  if (!scriptName || scriptName === '--help' || scriptName === '-h') {
    printUsage();
    return 0;
  }

  const handler = SCRIPTS[scriptName];
  if (!handler) {
    process.stderr.write(`Unknown script: ${scriptName}\nRun with --help to see available scripts.\n`);
    return 1;
  }

  return handler(args);
}

main()
  .then((code) => process.exit(code))
  .catch((err) => {
    process.stderr.write(String(err) + '\n');
    process.exit(1);
  });
