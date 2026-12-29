// Généré par l'atelier (X5, D-X5-2) : conformité de la lecture observatory-inspect
// au contrat backend complet. Ne pas modifier : régénérer.
import { describe, expect, it } from 'vitest';

import { decodeObservatoryInspectResponse } from './observatory-inspect.decoder';

type CompleteItem = {
    readonly id: string;
    readonly label: string;
    readonly aperture: number;
    readonly mode: string;
    readonly calibrated_on: string | null;
    readonly commissioned_at: string;
    readonly active: boolean;
    readonly settings?: unknown;
    readonly legacy: null | null;
    readonly revision: number;
};

// Fixture complète et typée, synthétisée depuis les types du contrat.
const COMPLETE_ITEM: CompleteItem = {
    id: '00000000-0000-4000-8000-000000000000',
    label: 'x',
    aperture: 0,
    mode: 'survey',
    calibrated_on: '2000-01-01',
    commissioned_at: '2000-01-01T00:00:00Z',
    active: false,
    settings: 0,
    legacy: null,
    revision: 0,
};
const READ = [
    ['idRead', 'id'],
    ['labelRead', 'label'],
    ['apertureRead', 'aperture'],
    ['modeRead', 'mode'],
    ['calibratedOnRead', 'calibrated_on'],
    ['commissionedAtRead', 'commissioned_at'],
    ['activeRead', 'active'],
    ['settingsRead', 'settings'],
    ['legacyRead', 'legacy'],
] as const;
const CHECKED = [
    ['idRead', 'id'],
    ['labelRead', 'label'],
    ['apertureRead', 'aperture'],
    ['modeRead', 'mode'],
    ['calibratedOnRead', 'calibrated_on'],
    ['commissionedAtRead', 'commissioned_at'],
    ['activeRead', 'active'],
    ['legacyRead', 'legacy'],
] as const;
const UNREAD: readonly string[] = ['revision'];
const WRONG: Readonly<Record<string, unknown>> = {
    id: 'x',
    label: 42,
    aperture: 'x',
    mode: 42,
    calibrated_on: 'x',
    commissioned_at: 'x',
    active: 'x',
    legacy: 'x',
};

function decodeItem(item: unknown): unknown {
    return decodeObservatoryInspectResponse(item);
}

const source = (name: string): unknown =>
    (COMPLETE_ITEM as Readonly<Record<string, unknown>>)[name];
const expected = Object.fromEntries(
    READ.map(([name, field]) => [name, source(field)])
);

describe('conformité du contrat : observatory-inspect', () => {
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
        for (const [, field] of CHECKED)
            expect(() =>
                decodeItem({ ...COMPLETE_ITEM, [field]: WRONG[field] })
            ).toThrow();
    });
});
