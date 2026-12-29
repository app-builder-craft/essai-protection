import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ApplicationConnectivity } from './connectivity';

describe('ApplicationConnectivity', () => {
    afterEach(() => {
        TestBed.resetTestingModule();
        vi.restoreAllMocks();
    });

    it('part de navigator.onLine', () => {
        Object.defineProperty(window.navigator, 'onLine', {
            configurable: true,
            get: () => false,
        });
        try {
            expect(TestBed.inject(ApplicationConnectivity).online()).toBe(
                false
            );
        } finally {
            Reflect.deleteProperty(window.navigator, 'onLine');
        }
    });

    it('suit les événements offline puis online de la fenêtre', () => {
        const connectivity = TestBed.inject(ApplicationConnectivity);
        window.dispatchEvent(new Event('offline'));
        expect(connectivity.online()).toBe(false);
        window.dispatchEvent(new Event('online'));
        expect(connectivity.online()).toBe(true);
    });

    it('retire ses écouteurs à la destruction', () => {
        const removed = vi.spyOn(window, 'removeEventListener');
        TestBed.inject(ApplicationConnectivity);
        TestBed.resetTestingModule();
        expect(removed.mock.calls.map(([name]) => name).sort()).toEqual([
            'offline',
            'online',
        ]);
    });

    it('n’expose qu’un signal en lecture seule', () => {
        const online = TestBed.inject(ApplicationConnectivity)
            .online as unknown as Record<string, unknown>;
        expect(online['set']).toBeUndefined();
        expect(online['update']).toBeUndefined();
    });
});
