import { Service, inject, signal } from '@angular/core';
import { catchError, defer, tap, throwError, type Observable } from 'rxjs';
import { ObservatoryRotateSource } from './observatory-rotate.source';
import { ActionRequestFailure, diagnostic } from './observatory-rotate.decoder';
import type {
    ObservatoryRotateInput,
    ObservatoryRotateProjection,
    ActionRequestDiagnostic,
} from './models';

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
    private readonly _result = signal<ObservatoryRotateProjection | undefined>(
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
        input: ObservatoryRotateInput
    ): Observable<ObservatoryRotateProjection> {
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
