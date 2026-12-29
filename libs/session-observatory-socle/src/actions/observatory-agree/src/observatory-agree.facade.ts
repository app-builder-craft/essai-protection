import { Service, inject, signal } from '@angular/core';
import { catchError, defer, tap, throwError, type Observable } from 'rxjs';
import { ObservatoryAgreeSource } from './observatory-agree.source';
import { ActionRequestFailure, diagnostic } from './observatory-agree.decoder';
import type {
    ObservatoryAgreeInput,
    ObservatoryAgreeProjection,
    ActionRequestDiagnostic,
} from './models';

export type ObservatoryAgreeState =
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
export class ObservatoryAgreeFacade {
    private readonly source = inject(ObservatoryAgreeSource);
    private generation = 0;
    private readonly _state = signal<ObservatoryAgreeState>('idle');
    private readonly _result = signal<ObservatoryAgreeProjection | undefined>(
        undefined
    );
    private readonly _error = signal<ActionRequestDiagnostic | undefined>(
        undefined
    );
    readonly state = this._state.asReadonly();
    readonly result = this._result.asReadonly();
    readonly error = this._error.asReadonly();
    reset(): void {
        this.generation++;
        this._result.set(undefined);
        this._error.set(undefined);
        this._state.set('idle');
    }
    submit(
        input: ObservatoryAgreeInput = {}
    ): Observable<ObservatoryAgreeProjection> {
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
