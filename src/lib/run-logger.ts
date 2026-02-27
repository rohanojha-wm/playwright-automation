/**
 * Creates a folder per run and writes logs to a txt file.
 */
import * as fs from 'fs';
import * as path from 'path';

const RUN_LOGS_DIR = 'run-logs';

function formatTimestamp(): string {
  const now = new Date();
  return now.toISOString().replace(/[:.]/g, '-').slice(0, 19);
}

export interface RunLogger {
  log(message: string): void;
  getRunPath(): string;
}

/**
 * Creates a run folder and returns a logger that writes to log.txt
 */
export function createRunLogger(scriptName: string): RunLogger {
  const timestamp = formatTimestamp();
  const runDir = path.join(RUN_LOGS_DIR, `${scriptName}-${timestamp}`);
  fs.mkdirSync(runDir, { recursive: true });
  const logPath = path.join(runDir, 'log.txt');

  return {
    log(message: string): void {
      fs.appendFileSync(logPath, message + '\n');
    },
    getRunPath(): string {
      return runDir;
    },
  };
}
