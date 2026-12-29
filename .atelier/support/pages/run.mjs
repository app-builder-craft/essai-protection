import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { journeysIn } from './journey-policy.mjs';
import {
    applications,
    playArguments,
    productRoot,
    reportPath,
} from './product.mjs';

rmSync(reportPath, { force: true });
const args = process.argv.slice(2);
const mode = playArguments(args);
try {
    if (mode === 'list')
        for (const { app } of applications())
            await journeysIn(productRoot, app);
    execFileSync(
        process.execPath,
        ['node_modules/@playwright/test/cli.js', 'test', ...args],
        { stdio: 'inherit' }
    );
} catch (error) {
    if (!error.status) console.error(error.message);
    process.exitCode = error.status || 1;
} finally {
    if (mode === 'partial')
        console.log('Essai partiel : ne remplace pas la suite entière');
}
