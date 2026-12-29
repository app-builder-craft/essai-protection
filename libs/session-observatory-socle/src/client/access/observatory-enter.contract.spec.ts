import { expect, it } from 'vitest';
import { decodeObservatoryEnterFailure } from './observatory-enter';
it('observatory-enter refuse un statut hors protocole', () => {
    expect(decodeObservatoryEnterFailure(600, null)).toMatchObject({
        kind: 'invalid-response',
        status: 0,
    });
});
