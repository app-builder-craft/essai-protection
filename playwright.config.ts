import { rmSync } from 'node:fs';
import { defineConfig } from '@playwright/test';
import {
    applications,
    playArguments,
    projectOf,
    reportPath,
} from './.atelier/support/pages/product.mjs';

let mode = 'full';
if (process.argv[2] === 'test') {
    rmSync(reportPath, { force: true });
    mode = playArguments(process.argv.slice(3));
}

export default defineConfig({
    testDir: '.',
    tsconfig: './tsconfig.e2e.json',
    globalSetup: './.atelier/support/pages/setup.mjs',
    reporter:
        mode === 'list'
            ? 'list'
            : [
                  ['line'],
                  [
                      './.atelier/support/pages/reporter.mjs',
                      { partial: mode === 'partial' },
                  ],
              ],
    outputDir: 'tmp/pages/playwright',
    fullyParallel: true,
    workers: 2,
    retries: 0,
    forbidOnly: true,
    projects: applications().map(({ app }) => projectOf(app)),
});
