import { test } from '@playwright/test';
import { casesOf, playCase } from '../../../.atelier/support/pages/frame.mjs';
import { readExamples } from '../../../.atelier/support/pages/read-plan.mjs';
import { readSubject } from '../../../.atelier/support/pages/product.mjs';

for (const name of casesOf('direct')) {
    test('Cadre ' + name, async ({ browser }) => {
        const subject = readSubject('session-observatory');
        await playCase(browser, name, subject, await readExamples(subject));
    });
}
