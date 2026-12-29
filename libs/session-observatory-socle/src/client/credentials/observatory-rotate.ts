import * as response from '../models/observatory-api/_runtime';
import {
    type ActionRequestDiagnostic,
    ActionRequestFailure,
    diagnostic,
} from '../models/observatory-api/_runtime';
import {
    decodeModelObservatoryBadRequest,
    type ObservatoryBadRequest,
} from '../models/observatory-api/observatory-bad-request';
import {
    decodeModelObservatoryCommandResult,
    type ObservatoryCommandResult,
} from '../models/observatory-api/observatory-command-result';
import {
    decodeModelObservatoryUnauthenticated,
    type ObservatoryUnauthenticated,
} from '../models/observatory-api/observatory-unauthenticated';
import {
    decodeModelObservatoryValidationError,
    type ObservatoryValidationError,
} from '../models/observatory-api/observatory-validation-error';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
    declareOperation,
    OPERATION_ACCESS,
} from '../../session/operation-access';
import { Injector, Service, inject, signal } from '@angular/core';
import {
    createActionRequestContext,
    OBSERVATORY_SERVICE_API_URL,
    type ActionRequestRequestPolicy,
} from '../../session';
import { catchError, defer, map, throwError, type Observable, tap } from 'rxjs';
export type { ObservatoryBadRequest } from '../models/observatory-api/observatory-bad-request';
export type { ObservatoryCommandResult } from '../models/observatory-api/observatory-command-result';
export type { ObservatoryFieldErrors } from '../models/observatory-api/observatory-field-errors';
export type { ObservatoryUnauthenticated } from '../models/observatory-api/observatory-unauthenticated';
export type { ObservatoryValidationError } from '../models/observatory-api/observatory-validation-error';
export type { ActionRequestDiagnostic } from '../models/observatory-api/_runtime';
export { ActionRequestFailure } from '../models/observatory-api/_runtime';
export { diagnostic } from '../models/observatory-api/_runtime';
export interface ObservatoryRotateInputRequestBody {
    readonly current_secret: string;
    readonly next_secret: string;
    readonly confirmation: string;
}
export interface ObservatoryRotateInput {
    readonly currentSecret: string;
    readonly nextSecret: string;
    readonly confirmation: string;
}
export interface ObservatoryRotateResult {
    readonly error: boolean;
    readonly message: string;
    readonly data: null;
}
class InvalidPayloadError extends Error {
    readonly code = 'INVALID_PAYLOAD';
    constructor(path: string, expected: string) {
        super(
            $localize`:Erreur de commande@@socle.error.request:La requête ne peut pas être traitée.`
        );
        this.name = 'InvalidPayloadError';
        void path;
        void expected;
    }
}
function invalid(path: string, expected: string): never {
    throw new InvalidPayloadError(path, expected);
}
const INPUT_FIELDS: ReadonlySet<string> = new Set<string>([
    'currentSecret',
    'nextSecret',
    'confirmation',
]);
export function validateObservatoryRotateInput(
    input: unknown
): ObservatoryRotateInput {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
        invalid('$', 'object');
    }
    const record = input as Readonly<Record<string, unknown>>;
    if (![Object.prototype, null].includes(Object.getPrototypeOf(record)))
        invalid('$', 'plain record');
    const keys = Reflect.ownKeys(record);
    if (keys.some((key) => typeof key !== 'string'))
        invalid('$', 'bounded own fields');
    for (const key of keys) {
        const entry = Object.getOwnPropertyDescriptor(record, key);
        if (!entry || !Object.hasOwn(entry, 'value') || !entry.enumerable)
            invalid('$', 'own data field');
    }
    for (const key of Object.keys(record)) {
        if (!INPUT_FIELDS.has(key)) invalid('$.' + key, 'declared field');
    }
    const entry0 = Object.getOwnPropertyDescriptor(record, 'currentSecret');
    if (!entry0 || !Object.hasOwn(entry0, 'value') || !entry0.enumerable)
        invalid('$.currentSecret', 'own data field');
    const value0 = entry0.value;
    if (typeof value0 !== 'string' || value0.trim().length === 0)
        invalid('$.currentSecret', 'non-empty string');
    const entry1 = Object.getOwnPropertyDescriptor(record, 'nextSecret');
    if (!entry1 || !Object.hasOwn(entry1, 'value') || !entry1.enumerable)
        invalid('$.nextSecret', 'own data field');
    const value1 = entry1.value;
    if (typeof value1 !== 'string' || value1.trim().length === 0)
        invalid('$.nextSecret', 'non-empty string');
    const entry2 = Object.getOwnPropertyDescriptor(record, 'confirmation');
    if (!entry2 || !Object.hasOwn(entry2, 'value') || !entry2.enumerable)
        invalid('$.confirmation', 'own data field');
    const value2 = entry2.value;
    if (typeof value2 !== 'string' || value2.trim().length === 0)
        invalid('$.confirmation', 'non-empty string');
    return {
        currentSecret: value0,
        nextSecret: value1,
        confirmation: value2,
    };
}
function decodeSuccessBody(
    payload: unknown,
    budget: response.Budget
): ObservatoryCommandResult {
    return decodeModelObservatoryCommandResult(payload, budget);
}
export function decodeObservatoryRotateResponse(
    payload: unknown
): ObservatoryRotateResult {
    try {
        const wire = decodeSuccessBody(payload, response.newBudget(true));
        return response.freezeRecord({
            ['error']: wire['error'],
            ['message']: wire['message'],
            ['data']: wire['data'],
        });
    } catch (error) {
        if (error instanceof response.ActionRequestFailure) throw error;
        throw new response.ActionRequestFailure(
            response.diagnostic('invalid-response', 0)
        );
    }
}
export function decodeObservatoryRotateFailure(
    status: number,
    payload: unknown
): ActionRequestDiagnostic & {
    readonly response?:
        | { readonly status: 400; readonly body: ObservatoryBadRequest }
        | { readonly status: 401; readonly body: ObservatoryUnauthenticated }
        | { readonly status: 422; readonly body: ObservatoryValidationError };
} {
    if (!Number.isInteger(status) || status < 0 || status > 599)
        return response.diagnostic('invalid-response', 0);
    const fallback = response.diagnostic(
        status === 401
            ? 'unauthenticated'
            : status === 403
              ? 'forbidden'
              : status === 0
                ? 'transport'
                : 'request',
        status
    );
    switch (status) {
        case 400: {
            try {
                const budget = response.newBudget(true);

                const body = decodeModelObservatoryBadRequest(payload, budget);
                return response.freezeRecord({
                    ...fallback,
                    response: response.freezeRecord({
                        status: 400 as const,
                        body,
                    }),
                });
            } catch {
                return fallback;
            }
        }
        case 401: {
            try {
                const budget = response.newBudget(true);

                const body = decodeModelObservatoryUnauthenticated(
                    payload,
                    budget
                );
                return response.freezeRecord({
                    ...fallback,
                    response: response.freezeRecord({
                        status: 401 as const,
                        body,
                    }),
                });
            } catch {
                return fallback;
            }
        }
        case 422: {
            try {
                const budget = response.newBudget(true);

                const body = decodeModelObservatoryValidationError(
                    payload,
                    budget
                );
                return response.freezeRecord({
                    ...fallback,
                    response: response.freezeRecord({
                        status: 422 as const,
                        body,
                    }),
                });
            } catch {
                return fallback;
            }
        }
        default:
            return fallback;
    }
}
const operationAccess = declareOperation({
    contract_id: 'observatory-api',
    service_id: 'observatory-service',
    operation_id: 'observatory-rotate',
    method: 'PATCH',
    path: '/credentials',
    security_scheme_id: 'observatory-bearer',
});
const REQUEST_POLICY: ActionRequestRequestPolicy = {
    authentication: { mode: 'host' },
};
@Service({ autoProvided: false })
export class ObservatoryRotateSource {
    private readonly http = inject(HttpClient);
    private readonly injector = inject(Injector);
    execute(
        input: ObservatoryRotateInput
    ): Observable<ObservatoryRotateResult> {
        return defer(() => {
            let baseUrl: string;
            try {
                baseUrl = this.injector.get(OBSERVATORY_SERVICE_API_URL);
            } catch {
                return throwError(
                    () => new ActionRequestFailure(diagnostic('transport', 0))
                );
            }
            let validated: ObservatoryRotateInput;
            try {
                validated = validateObservatoryRotateInput(input);
            } catch {
                return throwError(
                    () =>
                        new ActionRequestFailure(diagnostic('invalid-input', 0))
                );
            }

            const body: ObservatoryRotateInputRequestBody = {
                ['current_secret']: validated['currentSecret'],
                ['next_secret']: validated['nextSecret'],
                ['confirmation']: validated['confirmation'],
            };
            const url = [
                baseUrl.replace(/\/$/, ''),
                '/credentials'.replace(/^\//, ''),
            ].join('/');
            return this.http
                .request<unknown>('PATCH', url, {
                    body,
                    context: createActionRequestContext(REQUEST_POLICY).set(
                        OPERATION_ACCESS,
                        operationAccess
                    ),
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                    },
                    observe: 'response',
                })
                .pipe(
                    map((response) => {
                        if (response.status !== 200)
                            throw new ActionRequestFailure(
                                diagnostic('invalid-response', response.status)
                            );
                        return decodeObservatoryRotateResponse(response.body);
                    })
                );
        }).pipe(
            catchError((error: unknown) => {
                const failure =
                    error instanceof ActionRequestFailure
                        ? error
                        : new ActionRequestFailure(
                              error instanceof HttpErrorResponse
                                  ? decodeObservatoryRotateFailure(
                                        error.status,
                                        error.error
                                    )
                                  : diagnostic('invalid-response', 0)
                          );
                return throwError(() => failure);
            })
        );
    }
}
export type ObservatoryRotateState =
    | 'idle'
    | 'submitting'
    | 'applying-post-success'
    | 'success'
    | 'error'
    | 'committed-with-local-error';
export class ActionRequestPendingError extends Error {
    readonly code = 'ACTION_REQUEST_PENDING';
    readonly statusCode = 409;
    constructor() {
        super(
            $localize`:Commande déjà en cours@@socle.error.pending:Une requête est déjà en cours.`
        );
        this.name = 'ActionRequestPendingError';
    }
}
@Service({ autoProvided: false })
export class ObservatoryRotateFacade {
    private readonly source = inject(ObservatoryRotateSource);
    private generation = 0;
    private readonly _state = signal<ObservatoryRotateState>('idle');
    private readonly _result = signal<ObservatoryRotateResult | undefined>(
        undefined
    );
    private readonly _error = signal<
        ReturnType<typeof decodeObservatoryRotateFailure> | undefined
    >(undefined);
    readonly state = this._state.asReadonly();
    readonly result = this._result.asReadonly();
    readonly error = this._error.asReadonly();
    reset(): void {
        this.generation++;
        this._result.set(undefined);
        this._error.set(undefined);
        this._state.set('idle');
    }
    submit(input: ObservatoryRotateInput): Observable<ObservatoryRotateResult> {
        return defer(() => {
            if (this._state() === 'submitting')
                throw new ActionRequestPendingError();
            const generation = this.generation;
            this._state.set('submitting');
            this._result.set(undefined);
            this._error.set(undefined);
            return this.source.execute(input).pipe(
                tap((result) => {
                    if (generation !== this.generation)
                        throw new ActionRequestFailure(
                            diagnostic('invalid-response', 0)
                        );
                    this._result.set(result);
                    this._state.set('success');
                }),
                catchError((error: unknown) => {
                    if (generation !== this.generation)
                        return throwError(
                            () =>
                                new ActionRequestFailure(
                                    diagnostic('invalid-response', 0)
                                )
                        );
                    const failure =
                        error instanceof ActionRequestFailure
                            ? error
                            : new ActionRequestFailure(
                                  diagnostic('invalid-response', 0)
                              );
                    this._error.set(failure.diagnostic);
                    this._state.set('error');
                    return throwError(() => failure);
                })
            );
        });
    }
}
