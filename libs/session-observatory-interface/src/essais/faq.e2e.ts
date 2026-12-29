import { test, expect } from '@socle-testing/session-observatory';

import { questionCatalogue } from './commun';

test('FAQ : ouvrir sa réponse', async ({ page, ouvrir, verifierVisuel }) => {
    await ouvrir('page_5c00569274d183f4');
    const question = page.getByText(questionCatalogue);
    const answer = page.getByText('Les objets du catalogue.');
    await expect(answer).toBeHidden();
    await question.press('Enter');
    await expect(answer, 'FAQ_REPONSE_ABSENTE').toBeVisible();
    await verifierVisuel();
    await expect(question).toBeFocused();
    await question.press('Enter');
    await expect(answer, 'La réponse se referme').toBeHidden();
});
