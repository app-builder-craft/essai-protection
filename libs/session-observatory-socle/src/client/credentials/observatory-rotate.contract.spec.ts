import { expect, it } from 'vitest';
import { decodeObservatoryRotateFailure } from './observatory-rotate';
it('observatory-rotate refuse un statut hors protocole', () => {
    expect(decodeObservatoryRotateFailure(600, null)).toMatchObject({
        kind: 'invalid-response',
        status: 0,
    });
});
