import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
    declareOperation,
    OPERATION_ACCESS,
} from '../../../session/operation-access';
const operationAccess = declareOperation({
    contract_id: 'observatory-api',
    service_id: 'observatory-service',
    operation_id: 'observatory-rotate',
    method: 'PATCH',
    path: '/credentials',
    security_scheme_id: 'observatory-bearer',
});
import { Injector, Service, inject } from '@angular/core';
import {
    createActionRequestContext,
    OBSERVATORY_SERVICE_API_URL,
    type ActionRequestRequestPolicy,
} from '../../../session';
import { catchError, defer, map, throwError, type Observable } from 'rxjs';
import type {
    ObservatoryRotateInput,
    ObservatoryRotateProjection,
    ObservatoryRotateInputRequestBody,
} from './models';
import {
    ActionRequestFailure,
    diagnostic,
    decodeObservatoryRotateResponse,
    decodeObservatoryRotateFailure,
} from './observatory-rotate.decoder';
import { validateObservatoryRotateInput } from './validation';

const REQUEST_POLICY: ActionRequestRequestPolicy = {
    authentication: { mode: 'host' },
};
@Service({ autoProvided: false })
export class ObservatoryRotateSource {
    private readonly http = inject(HttpClient);
    private readonly injector = inject(Injector);
    execute(
        input: ObservatoryRotateInput
    ): Observable<ObservatoryRotateProjection> {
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
                ['current_secret']: validated['current_secret'],
                ['next_secret']: validated['next_secret'],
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
