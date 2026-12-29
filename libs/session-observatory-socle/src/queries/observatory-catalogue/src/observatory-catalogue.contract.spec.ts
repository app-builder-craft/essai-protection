// Généré par l'atelier (X5, D-X5-2) : conformité de la lecture observatory-catalogue
// au contrat backend complet. Ne pas modifier : régénérer.
import { describe, expect, it } from 'vitest';

import { decodeObservatoryCatalogueResponse } from './observatory-catalogue.decoder';

type CompleteItem = { readonly id: string; readonly label: string | null };

// Fixture complète et typée, synthétisée depuis les types du contrat.
const COMPLETE_ITEM: CompleteItem = { id: 'x', label: 'x' };
const PAGE = { current_page: 0, last_page: 0, per_page: 0, total: 0 };
const READ = [
    ['id', 'id'],
    ['label', 'label'],
] as const;
const UNREAD: readonly string[] = [];
const WRONG: Readonly<Record<string, unknown>> = { id: 42, label: 42 };

function decodeItem(item: unknown): unknown {
    return decodeObservatoryCatalogueResponse({
        error: false,
        message: 'OK',
        data: { ...PAGE, items: [item] },
    }).items[0];
}

const source = (name: string): unknown =>
    (COMPLETE_ITEM as Readonly<Record<string, unknown>>)[name];
const expected = Object.fromEntries(
    READ.map(([name, field]) => [name, source(field)])
);

describe('conformité du contrat : observatory-catalogue', () => {
    it('la fixture complète et typée est acceptée ; la sortie ne porte que les champs lus', () => {
        expect(decodeItem(COMPLETE_ITEM)).toEqual(expected);
    });

    it('un champ non lu modifié, supprimé, ou un champ ajouté, est accepté et absent de la sortie', () => {
        for (const field of UNREAD) {
            expect(
                decodeItem({ ...COMPLETE_ITEM, [field]: { changed: true } })
            ).toEqual(expected);
            expect(
                decodeItem(
                    Object.fromEntries(
                        Object.entries(COMPLETE_ITEM).filter(
                            ([key]) => key !== field
                        )
                    )
                )
            ).toEqual(expected);
        }
        expect(
            decodeItem({ ...COMPLETE_ITEM, conformance_added_field: 1 })
        ).toEqual(expected);
    });

    it('un champ lu de mauvais type est refusé', () => {
        for (const [, field] of READ)
            expect(() =>
                decodeItem({ ...COMPLETE_ITEM, [field]: WRONG[field] })
            ).toThrow();
    });
});
