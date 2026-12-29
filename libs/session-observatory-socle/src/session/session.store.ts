import { DOCUMENT } from '@angular/common';
import { computed, inject, Service, signal } from '@angular/core';
import type { HttpRequest } from '@angular/common/http';
import {
    SESSION_ENDPOINTS,
    SESSION_STORAGE_KEY,
    type ApplicationSessionPort,
    type SessionConfiguration,
    type SessionProducer,
    type SessionMenuItem,
    type SessionNotice,
} from './session.types';
import {
    pendingStage,
    pointer,
    projectSession,
    snapshot,
    sessionMenu,
    routePermitted,
    restoreTabSession,
    serializeTabSession,
    staleTabSessionKeys,
    SessionFailure,
    TAB_SESSION_MAX_CHARS,
    type TabSession,
} from './session.projection';

import { operationMatches, OPERATION_ACCESS } from './operation-access';
export const SESSION_CONFIGURATION: SessionConfiguration = {
    storage: 'tab',
    producer: {
        page_id: 'page_c2e42ac0a73b5db1',
        action_id: 'enter',
        response_status: 200,
        result_model_id: 'observatory-session-result',
    },
    projection: {
        token_pointer: '/credential/value',
        subject_pointer: '/member',
        menu_pointer: '/member/sections',
        allowed_paths_pointer: '/member/paths',
        permissions_pointer: '/member/grants',
    },
    stages: [
        {
            id: 'review',
            page_id: 'page_1211fe2b352feadb',
            predicate: {
                pointer: '/member/consent/accepted_at',
                operator: 'is-null',
            },
            completion: {
                producer: {
                    page_id: 'page_1211fe2b352feadb',
                    action_id: 'agree',
                    response_status: 200,
                    result_model_id: 'observatory-command-result',
                },
                effect: 'acknowledge',
                result_condition: { pointer: '/error', equals: false },
            },
        },
        {
            id: 'renew',
            page_id: 'page_22fc70d0f7ccab66',
            predicate: { pointer: '/member/must_rotate', operator: 'is-true' },
            completion: {
                producer: {
                    page_id: 'page_22fc70d0f7ccab66',
                    action_id: 'rotate',
                    response_status: 200,
                    result_model_id: 'observatory-command-result',
                },
                effect: 'clear-and-reconnect',
                result_condition: { pointer: '/error', equals: false },
            },
        },
    ],
    landing_page_id: 'page_db82390051ad327d',
    reconnect_page_id: 'page_c2e42ac0a73b5db1',
    logout_label: 'Se déconnecter',
    menu: {
        label_pointer: '/caption',
        path_pointer: '/href',
        children_pointer: '/entries',
    },
    routes: [
        {
            page_id: 'page_c2e42ac0a73b5db1',
            path: '/enter',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_1211fe2b352feadb',
            path: '/agree',
            access: { mode: 'authenticated', permissions: [] },
        },
        {
            page_id: 'page_22fc70d0f7ccab66',
            path: '/rotate',
            access: { mode: 'authenticated', permissions: [] },
        },
        {
            page_id: 'page_db82390051ad327d',
            path: '/dashboard',
            access: { mode: 'authenticated', permissions: [] },
        },
        {
            page_id: 'page_145498414439dc94',
            path: '/catalogue',
            access: { mode: 'authenticated', permissions: [] },
        },
        {
            page_id: 'page_15a5663879d7332a',
            path: '/restricted',
            access: { mode: 'authorized', permissions: ['override'] },
        },
        {
            page_id: 'page_bb20e72358232758',
            path: '/instruments/:instrumentId',
            access: {
                mode: 'authenticated',
                permissions: [],
                path_from_page_id: 'page_145498414439dc94',
            },
        },
        {
            page_id: 'page_766056fafb4b4664',
            path: '/information',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_5c00569274d183f4',
            path: '/faq',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_f0839e259af84d47',
            path: '/notice-1',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_15ae385da63550fb',
            path: '/notice-2',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_9065dcd141175501',
            path: '/notice-3',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_468dc5870ea0942b',
            path: '/notice-4',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_c8ebd89319ba1abd',
            path: '/notice-5',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_646488491b2eb8ca',
            path: '/notice-6',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_e44e80b80ba66bfe',
            path: '/notice-7',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_0ffd67250f4a1ead',
            path: '/notice-8',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_efcb70d26f758f94',
            path: '/notice-9',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_e69d36aace3fb186',
            path: '/notice-10',
            access: { mode: 'public', permissions: [] },
        },
        {
            page_id: 'page_f1ddae4cb8754333',
            path: '/notice-11',
            access: { mode: 'public', permissions: [] },
        },
    ],
};
// Empreinte de la configuration rendue (V3.7.10) : une session gardée sous
// une autre configuration (étapes, pointeurs, protocole) est effacée.
export const SESSION_CONFIGURATION_SHA256 =
    '843b2636eb946edcde0d8e318ed4949da61f3badb1b65194658bf1eca8670a2b';
const SESSION_APP = 'session-observatory';
function sameProducer(left: SessionProducer, right: SessionProducer): boolean {
    return (
        left.page_id === right.page_id &&
        left.action_id === right.action_id &&
        left.response_status === right.response_status &&
        left.result_model_id === right.result_model_id
    );
}
// Stockage de session de l'onglet, ou rien : indisponible (SecurityError quand
// la persistance est bloquée), la session vit en mémoire pour ce document.
function tabStorage(view: (Window & typeof globalThis) | null): Storage | null {
    try {
        return view?.sessionStorage ?? null;
    } catch {
        return null;
    }
}
@Service({ autoProvided: true })
export class ApplicationSession implements ApplicationSessionPort {
    private readonly endpoints = inject(SESSION_ENDPOINTS);
    private readonly key = inject(SESSION_STORAGE_KEY);
    private readonly view = inject(DOCUMENT).defaultView;
    private readonly storage = this.key === null ? null : tabStorage(this.view);
    private readonly state = signal<TabSession | null>(null);
    private readonly generation = signal(0);
    private readonly said = signal<SessionNotice>('');
    readonly notice = this.said.asReadonly();
    readonly epoch = this.generation.asReadonly();
    // IDENTITÉ de la session, son jeton ; l'époque change aussi à chaque étape acquittée.
    readonly identity = computed(() => this.state()?.token ?? null);
    readonly connected = computed(() => this.state() !== null);
    readonly stage = computed(() => {
        const session = this.state();
        return session ? pendingStage(session, SESSION_CONFIGURATION) : null;
    });
    readonly menu = computed<readonly SessionMenuItem[]>(() => {
        const state = this.state();
        return !state || this.stage()
            ? Object.freeze([])
            : sessionMenu(
                  state.menu,
                  state.paths,
                  state.permissions,
                  SESSION_CONFIGURATION
              );
    });
    // Reprise SYNCHRONE, avant la première décision de route : le service naît
    // à sa première injection, par la garde de la navigation initiale.
    constructor() {
        const restored = this.restore();
        if (restored) this.state.set(restored);
    }
    private restore(): TabSession | null {
        const storage = this.storage;
        const key = this.key;
        if (!storage || key === null) return null;
        try {
            for (const stale of staleTabSessionKeys(
                Array.from({ length: storage.length }, (_, index) =>
                    storage.key(index)
                ),
                key,
                SESSION_APP
            ))
                storage.removeItem(stale);
            // Copie de l'onglet ouvreur (norme HTML) : effacée, jamais reprise.
            if (this.view?.opener !== null) {
                storage.removeItem(key);
                return null;
            }
            const raw = storage.getItem(key);
            if (raw === null) return null;
            try {
                return restoreTabSession(
                    raw,
                    SESSION_APP,
                    SESSION_CONFIGURATION_SHA256,
                    SESSION_CONFIGURATION
                );
            } catch {
                storage.removeItem(key);
                return null;
            }
        } catch {
            return null;
        }
    }
    private persist(session: TabSession): void {
        const storage = this.storage;
        if (!storage || this.key === null) return;
        try {
            const value = serializeTabSession(
                session,
                SESSION_APP,
                SESSION_CONFIGURATION_SHA256
            );
            if (value.length > TAB_SESSION_MAX_CHARS)
                storage.removeItem(this.key);
            else storage.setItem(this.key, value);
        } catch {
            this.forget();
        }
    }
    private forget(): void {
        try {
            if (this.storage && this.key !== null)
                this.storage.removeItem(this.key);
        } catch {
            // Stockage indisponible : rien n'est gardé.
        }
    }
    path(pageId: string): string {
        const route = SESSION_CONFIGURATION.routes.find(
            (entry) => entry.page_id === pageId
        );
        if (!route) throw new SessionFailure('SESSION_RESULT');
        return route.path;
    }
    nextPath(): string {
        return this.path(
            !this.connected()
                ? SESSION_CONFIGURATION.reconnect_page_id
                : (this.stage()?.page_id ??
                      SESSION_CONFIGURATION.landing_page_id)
        );
    }
    establish(
        producer: SessionProducer,
        result: unknown,
        epoch: number
    ): string {
        if (epoch !== this.epoch()) throw new SessionFailure('SESSION_CHANGED');
        if (!sameProducer(producer, SESSION_CONFIGURATION.producer))
            throw new SessionFailure('SESSION_RESULT');
        const session = projectSession(snapshot(result), SESSION_CONFIGURATION);
        this.generation.update((value) => value + 1);
        this.said.set('');
        this.state.set(session);
        this.persist(session);
        return this.nextPath();
    }
    complete(
        stageId: string,
        producer: SessionProducer,
        result: unknown,
        epoch: number
    ): string {
        if (epoch !== this.epoch()) throw new SessionFailure('SESSION_CHANGED');
        const state = this.state();
        const stage = this.stage();
        if (
            !state ||
            !stage ||
            stage.id !== stageId ||
            !sameProducer(producer, stage.completion.producer)
        )
            throw new SessionFailure('SESSION_RESULT');
        const condition = stage.completion.result_condition;
        if (
            condition &&
            pointer(snapshot(result), condition.pointer) !== condition.equals
        )
            throw new SessionFailure('SESSION_RESULT');
        if (stage.completion.effect === 'clear-and-reconnect')
            this.clear(epoch);
        else {
            const next: TabSession = Object.freeze({
                ...state,
                acknowledged: new Set<string>([...state.acknowledged, stageId]),
            });
            this.generation.update((value) => value + 1);
            this.state.set(next);
            this.persist(next);
        }
        return this.nextPath();
    }
    // Déconnexion, 401, effet clear-and-reconnect : la clé de l'onglet est
    // effacée, PUIS l'état.
    clear(epoch = this.epoch(), notice: SessionNotice = ''): boolean {
        if (epoch !== this.epoch()) return false;
        const wasConnected = this.connected();
        this.forget();
        this.generation.update((value) => value + 1);
        this.said.set(wasConnected ? notice : '');
        this.state.set(null);
        return wasConnected;
    }
    destination(pageId: string): string | null {
        const route = SESSION_CONFIGURATION.routes.find(
            (entry) => entry.page_id === pageId
        );
        if (!route) return this.nextPath();
        if (route.access.mode === 'public')
            return this.connected() &&
                pageId === SESSION_CONFIGURATION.reconnect_page_id
                ? this.nextPath()
                : null;
        if (!this.connected()) return this.nextPath();
        const stage = this.stage();
        if (stage)
            return pageId === stage.page_id ? null : this.path(stage.page_id);
        if (pageId === SESSION_CONFIGURATION.landing_page_id) return null;
        const state = this.state();
        const sourceId = route.access.path_from_page_id;
        if (sourceId !== undefined) {
            const source = SESSION_CONFIGURATION.routes.find(
                (entry) => entry.page_id === sourceId
            );
            return state &&
                source &&
                state.paths.includes(source.path) &&
                routePermitted(source, state.permissions) &&
                routePermitted(route, state.permissions)
                ? null
                : this.nextPath();
        }
        return state &&
            state.paths.includes(route.path) &&
            routePermitted(route, state.permissions)
            ? null
            : this.nextPath();
    }
    authorize<T>(request: HttpRequest<T>): HttpRequest<T> | null {
        // Frontière du Bearer (décision T-C2, ADR 0108) : URL absolue dont le
        // chemin brut est sa propre sérialisation, même origine que la base,
        // segments du gabarit reconnus par la règle R0 ; jamais une URL
        // relative ni un chemin que l'analyseur normalise.
        if (
            !operationMatches(
                request.context.get(OPERATION_ACCESS),
                request.url,
                request.method,
                this.endpoints
            )
        )
            return null;
        const token = this.state()?.token;
        if (!token) throw new SessionFailure('SESSION_REQUIRED');
        return request.clone({
            setHeaders: { Authorization: 'Bearer ' + token },
            cache: 'no-store',
            redirect: 'error',
            credentials: 'omit',
            transferCache: false,
        });
    }
}
