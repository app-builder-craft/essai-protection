import { test, expect } from '@socle-testing/session-observatory';

import { ouvrirSessionCatalogue } from './commun';

test('Étape review : refus, reprise et envoi unique', async ({
    page,
    connecter,
    refuser,
    servir,
    appels,
}) => {
    await connecter({ due: 'review' });
    refuser('observatory-api/observatory-agree', {
        statut: 400,
        corps: { error: true, message: 'Refus', statusCode: 400 },
    });
    const submit = page.getByRole('button', { name: 'Valider l’étape' });
    await submit.click();
    await expect(page.getByText('Étape refusée.')).toBeVisible();
    await expect(page).toHaveURL((url) => url.pathname.endsWith('/agree'));
    let release!: () => void;
    const hold = new Promise<void>((done) => {
        release = done;
    });
    servir('observatory-api/observatory-agree', {
        statut: 200,
        corps: { error: false, message: 'Accepted', data: null },
        retenir: hold,
    });
    try {
        await submit.dblclick();
    } finally {
        release();
    }
    await expect(page).toHaveURL((url) => url.pathname.endsWith('/dashboard'));
    expect(appels('observatory-api/observatory-agree')).toHaveLength(2);
});

test('Étape renew : refus, reprise et envoi unique', async ({
    page,
    connecter,
    refuser,
    servir,
    appels,
}) => {
    await connecter({ due: 'renew' });
    refuser('observatory-api/observatory-rotate', {
        statut: 400,
        corps: { error: true, message: 'Refus', statusCode: 400 },
    });
    const submit = page.getByRole('button', { name: 'Valider l’étape' });
    await submit.click();
    await expect(page.getByText('Étape refusée.')).toBeVisible();
    await expect(page).toHaveURL((url) => url.pathname.endsWith('/rotate'));
    let release!: () => void;
    const hold = new Promise<void>((done) => {
        release = done;
    });
    servir('observatory-api/observatory-rotate', {
        statut: 200,
        corps: { error: false, message: 'Accepted', data: null },
        retenir: hold,
    });
    try {
        await submit.dblclick();
    } finally {
        release();
    }
    await expect(page).toHaveURL((url) => url.pathname.endsWith('/enter'));
    expect(appels('observatory-api/observatory-rotate')).toHaveLength(2);
});

test('Le catalogue réagit au choix et prévoit le vide', async ({
    page,
    connecter,
    ouvrir,
    servir,
    appels,
}) => {
    await ouvrirSessionCatalogue(connecter);
    await ouvrir('page_145498414439dc94');
    await expect(page.getByText('Atlas de banc')).toBeVisible();
    servir('observatory-api/observatory-catalogue', {
        statut: 200,
        corps: {
            error: false,
            message: 'OK',
            data: {
                items: [],
                current_page: 1,
                last_page: 1,
                per_page: 1,
                total: 0,
            },
        },
    });
    await page.getByRole('button', { name: 'Choisir le catalogue' }).click();
    await expect(page.getByText('Aucun objet')).toBeVisible();
    expect(
        appels('observatory-api/observatory-catalogue').at(-1)?.query
    ).toEqual({ page: '2' });
});

test('Le catalogue annonce une panne du service', async ({
    page,
    connecter,
    ouvrir,
    servir,
    appels,
    verifierVisuel,
}) => {
    await ouvrirSessionCatalogue(connecter);
    servir('observatory-api/observatory-catalogue', { statut: 503 });
    await ouvrir('page_145498414439dc94');
    await expect(
        page.getByRole('alert').filter({ hasText: 'Lecture en panne' })
    ).toBeVisible();
    expect(appels('observatory-api/observatory-catalogue').at(-1)?.status).toBe(
        503
    );
    await verifierVisuel();
});

test('La fiche demande et affiche une donnée synthétisée', async ({
    page,
    connecter,
    ouvrir,
    appels,
}) => {
    await ouvrirSessionCatalogue(connecter);
    await ouvrir('page_bb20e72358232758', {
        instrumentId: '00000000-0000-4000-8000-000000000001',
    });
    await expect(
        page.getByText('1 janvier 2000', { exact: true })
    ).toBeVisible();
    expect(
        appels('observatory-api/observatory-inspect').at(-1)?.params
    ).toEqual({
        instrument_id: '00000000-0000-4000-8000-000000000001',
    });
});

test('La fille affiche sa date et envoie par la façade', async ({
    page,
    connecter,
    ouvrir,
    servir,
    refuser,
    appels,
}) => {
    await ouvrirSessionCatalogue(connecter);
    await ouvrir('page_bb20e72358232758');
    await expect(
        page.getByText('3 janvier 2025', { exact: true })
    ).toBeVisible();
    const change = page.getByRole('button', { name: 'Modifier' });
    refuser('observatory-api/observatory-change', {
        statut: 400,
        corps: { error: true, message: 'Refus', statusCode: 400 },
    });
    await change.click();
    await expect(page.getByText('error', { exact: true })).toBeVisible();
    servir('observatory-api/observatory-change', {
        statut: 200,
        corps: { error: false, message: 'Accepted', data: null },
    });
    const response = page.waitForResponse(
        (reply) =>
            reply.status() === 200 &&
            new URL(reply.url()).pathname.endsWith('/changes')
    );
    await change.click();
    await response;
    await expect(page.getByText('success', { exact: true })).toBeVisible();
    expect(appels('observatory-api/observatory-change')).toHaveLength(2);

    servir('observatory-api/observatory-change', {
        issue: 'coupure',
        envoi: undefined,
    });
    await change.click();
    await expect(
        page.getByText('Réponse perdue', { exact: true })
    ).toBeVisible();
    await change.press('Enter');
    await expect(change).toBeDisabled();
    const calls = appels('observatory-api/observatory-change');
    expect(calls).toHaveLength(3);
    expect(calls.at(-1)?.status).toBeUndefined();
});
