import { expect, it } from 'vitest';
import { decodeObservatoryAgreeFailure } from './observatory-agree';
it('observatory-agree refuse un statut hors protocole', () => {
    expect(decodeObservatoryAgreeFailure(600, null)).toMatchObject({
        kind: 'invalid-response',
        status: 0,
    });
});
