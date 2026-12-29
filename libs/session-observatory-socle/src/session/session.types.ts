import { InjectionToken } from '@angular/core';

export interface SessionProducer {
    readonly page_id: string;
    readonly action_id: string;
    readonly response_status: number;
    readonly result_model_id: string;
}
export interface SessionStage {
    readonly id: string;
    readonly page_id: string;
    readonly predicate: {
        readonly pointer: string;
        readonly operator: 'is-null' | 'is-true';
    };
    readonly completion: {
        readonly producer: SessionProducer;
        readonly effect: 'acknowledge' | 'clear-and-reconnect';
        readonly result_condition?: {
            readonly pointer: string;
            readonly equals: boolean;
        };
    };
}
export interface SessionRoute {
    readonly page_id: string;
    readonly path: string;
    readonly access: {
        readonly mode: 'public' | 'authenticated' | 'authorized';
        readonly permissions: readonly string[];
        readonly path_from_page_id?: string;
    };
}
export interface SessionConfiguration {
    readonly storage: 'tab';
    readonly producer: SessionProducer;
    readonly projection: {
        readonly token_pointer: string;
        readonly subject_pointer: string;
        readonly menu_pointer: string;
        readonly allowed_paths_pointer: string;
        readonly permissions_pointer?: string;
    };
    readonly stages: readonly SessionStage[];
    readonly landing_page_id: string;
    readonly reconnect_page_id: string;
    readonly logout_label: string;
    readonly menu: {
        readonly label_pointer: string;
        readonly path_pointer: string;
        readonly children_pointer?: string;
    };
    readonly routes: readonly SessionRoute[];
}
export interface SessionEndpoint {
    readonly contract_id: string;
    readonly service_id: string;
    readonly base_url: string;
}
export interface SessionMenuItem {
    readonly id: string;
    readonly label: string;
    readonly path: string | null;
    readonly children: readonly SessionMenuItem[];
}
// Ce que la page de connexion dit une fois : jamais gardé, jamais une donnée.
export type SessionNotice = '' | 'expired' | 'unconfirmed';
export interface ApplicationSessionPort {
    epoch(): number;
    connected(): boolean;
    establish(
        producer: SessionProducer,
        result: unknown,
        epoch: number
    ): string;
    complete(
        stageId: string,
        producer: SessionProducer,
        result: unknown,
        epoch: number
    ): string;
}
export const APPLICATION_SESSION = new InjectionToken<ApplicationSessionPort>(
    'Application session'
);
export const SESSION_ENDPOINTS = new InjectionToken<readonly SessionEndpoint[]>(
    'Session endpoint bindings',
    { factory: () => Object.freeze([]) }
);
// Clé de la session gardée dans l'onglet (cadrage § 22) : fournie par la COQUE,
// seule à porter le préfixe du produit. Sans fournisseur, la session vit en
// mémoire pour ce document.
export const SESSION_STORAGE_KEY = new InjectionToken<string | null>(
    'Session tab storage key',
    { factory: () => null }
);
