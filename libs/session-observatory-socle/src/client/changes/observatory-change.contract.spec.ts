import { expect, it } from 'vitest';
import { decodeObservatoryChangeFailure } from './observatory-change';
it('observatory-change refuse un statut hors protocole', () => {
    expect(decodeObservatoryChangeFailure(600, null)).toMatchObject({
        kind: 'invalid-response',
        status: 0,
    });
});
