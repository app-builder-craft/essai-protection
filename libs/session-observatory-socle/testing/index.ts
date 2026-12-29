import type { Page, TestType } from '@playwright/test';
import { journeys } from '../../../.atelier/support/pages/journey.mjs';
export { expect } from '../../../.atelier/support/pages/journey.mjs';

type Operation = string | { contract_id: string; operation_id: string };
type Answer = {
    exemple?: string;
    statut?: number;
    corps?: unknown;
    envoi?: unknown;
    issue?: 'refus' | 'coupure';
    retenir?: Promise<unknown>;
};
type Fixtures = {
    page: Page;
    connecter: (options?: {
        paths?: string[];
        due?: string;
        without?: string | string[];
        withoutPath?: string;
        subject?: Record<string, string | number | boolean>;
    }) => Promise<void>;
    preparerDeconnexion: () => void;
    ouvrir: (
        page: string,
        params?: Record<string, string | number>
    ) => Promise<void>;
    verifierVisuel: () => Promise<void>;
    servir: (operation: Operation, answer: Answer) => void;
    appels: (operation?: Operation) => {
        id: string;
        body?: unknown;
        params: Record<string, string>;
        query: Record<string, unknown>;
        status?: number;
    }[];
    refuser: (operation: Operation, answer?: Answer) => void;
};
export const test = journeys('session-observatory') as unknown as TestType<
    Fixtures,
    object
>;
