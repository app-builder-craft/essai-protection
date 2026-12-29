import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';

import { ApplicationSession, SESSION_CONFIGURATION } from './session.store';

const ROUTES: readonly string[] = SESSION_CONFIGURATION.routes.map(
    (route) => route.path
);
const ROUTE_PATTERN = new RegExp(
    '^/(?:(?:[a-z0-9]+(?:-[a-z0-9]+)*|:[a-z][A-Za-z0-9]*)(?:/(?:[a-z0-9]+(?:-[a-z0-9]+)*|:[a-z][A-Za-z0-9]*))*/?)?$'
);
const STAGES = SESSION_CONFIGURATION.stages;

function place(
    target: Record<string, unknown>,
    path: string,
    value: unknown
): void {
    const keys = path
        .slice(1)
        .split('/')
        .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~'));
    let current = target;
    for (const key of keys.slice(0, -1)) {
        const next = current[key];
        if (!next || typeof next !== 'object') current[key] = {};
        current = current[key] as Record<string, unknown>;
    }
    current[keys[keys.length - 1]] = value;
}

function sessionResult(pending: readonly boolean[]): Record<string, unknown> {
    const projection = SESSION_CONFIGURATION.projection;
    const value: Record<string, unknown> = {};
    place(value, projection.subject_pointer, {});
    place(value, projection.token_pointer, 'jeton-de-contrat');
    place(value, projection.allowed_paths_pointer, [...ROUTES]);
    if (projection.permissions_pointer !== undefined)
        place(value, projection.permissions_pointer, []);
    place(value, projection.menu_pointer, []);
    STAGES.forEach((stage, index) =>
        place(
            value,
            stage.predicate.pointer,
            stage.predicate.operator === 'is-null'
                ? pending[index]
                    ? null
                    : 'fait'
                : pending[index]
        )
    );
    return value;
}

function expectDeclared(path: string | null): void {
    if (path === null) return;
    expect(ROUTES).toContain(path);
    expect(ROUTE_PATTERN.test(path)).toBe(true);
}

const COMBINATIONS: readonly (readonly boolean[])[] = Array.from(
    { length: 2 ** Math.min(STAGES.length, 8) },
    (_, mask) => STAGES.map((_stage, index) => (mask & (1 << index)) !== 0)
);

describe('ApplicationSession : navigation bornée aux routes déclarées', () => {
    afterEach(() => TestBed.resetTestingModule());

    it('déclare des chemins conformes au motif de route du schéma', () => {
        for (const path of ROUTES) expect(ROUTE_PATTERN.test(path)).toBe(true);
    });

    it('sans session, rend la route de reconnexion et des destinations déclarées', () => {
        const session = TestBed.inject(ApplicationSession);
        expect(session.nextPath()).toBe(
            session.path(SESSION_CONFIGURATION.reconnect_page_id)
        );
        expectDeclared(session.nextPath());
        for (const route of SESSION_CONFIGURATION.routes)
            expectDeclared(session.destination(route.page_id));
        expectDeclared(session.destination('page-absente'));
    });

    for (const pending of COMBINATIONS) {
        it(
            'étapes en attente ' +
                JSON.stringify(pending) +
                ' : établir puis compléter ne rend que des routes déclarées',
            () => {
                const session = TestBed.inject(ApplicationSession);
                expectDeclared(
                    session.establish(
                        SESSION_CONFIGURATION.producer,
                        sessionResult(pending),
                        session.epoch()
                    )
                );
                for (const route of SESSION_CONFIGURATION.routes)
                    expectDeclared(session.destination(route.page_id));
                for (let step = 0; step <= STAGES.length; step++) {
                    const stage = session.stage();
                    if (!stage) break;
                    const completion: Record<string, unknown> = {};
                    const condition = stage.completion.result_condition;
                    if (condition)
                        place(completion, condition.pointer, condition.equals);
                    expectDeclared(
                        session.complete(
                            stage.id,
                            stage.completion.producer,
                            completion,
                            session.epoch()
                        )
                    );
                    expectDeclared(session.nextPath());
                    if (!session.connected()) break;
                }
                expect(session.stage()).toBeNull();
            }
        );
    }
});
