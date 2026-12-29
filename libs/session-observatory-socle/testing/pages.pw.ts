import { test } from '@playwright/test';
import { matrix } from '../../../.atelier/support/pages/matrix.mjs';
import { playMatrix } from '../../../.atelier/support/pages/matrix-browser.mjs';
import { readSubject } from '../../../.atelier/support/pages/product.mjs';
import {
    readExamples,
    exampleDecoder,
} from '../../../.atelier/support/pages/read-plan.mjs';
import { validateExample } from '../../../.atelier/support/pages/read-data.mjs';

const app = 'session-observatory';
const subject = readSubject(app);
const cases = matrix(subject, subject.experience.page_ids);

test('Exemples de données', async ({}, info) => {
    for (const example of await readExamples(subject)) {
        const decode =
            example.body === undefined
                ? undefined
                : await exampleDecoder(subject, example);
        const validation = validateExample(example, decode, example.path);
        if (!decode && validation?.warning)
            info.annotations.push({
                type: 'pages-warning',
                description: validation.warning,
            });
    }
});

for (const item of cases) {
    test(item.title, async ({ browser }, info) => {
        const warnings = await playMatrix(
            test,
            browser,
            readSubject(app, item.locale),
            item,
            await readExamples(subject)
        );
        for (const warning of new Set(warnings))
            info.annotations.push({
                type: 'pages-warning',
                description: warning,
            });
    });
}
