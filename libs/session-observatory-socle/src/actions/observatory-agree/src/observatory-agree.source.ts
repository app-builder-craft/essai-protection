import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
    declareOperation,
    OPERATION_ACCESS,
} from '../../../session/operation-access';
const operationAccess = declareOperation({
    contract_id: 'observatory-api',
    service_id: 'observatory-service',
    operation_id: 'observatory-agree',
    method: 'POST',
    path: '/consents',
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
    ObservatoryAgreeInput,
    ObservatoryAgreeProjection,
} from './models';
import {
    ActionRequestFailure,
    diagnostic,
    decodeObservatoryAgreeResponse,
    decodeObservatoryAgreeFailure,
} from './observatory-agree.decoder';
import { validateObservatoryAgreeInput } from './validation';

const REQUEST_POLICY: ActionRequestRequestPolicy = {
    authentication: { mode: 'host' },
};
@Service({ autoProvided: false })
export class ObservatoryAgreeSource {
    private readonly http = inject(HttpClient);
    private readonly injector = inject(Injector);
    execute(
        input: ObservatoryAgreeInput = {}
    ): Observable<ObservatoryAgreeProjection> {
        return defer(() => {
            let baseUrl: string;
            try {
                baseUrl = this.injector.get(OBSERVATORY_SERVICE_API_URL);
            } catch {
                return throwError(
                    () => new ActionRequestFailure(diagnostic('transport', 0))
                );
            }
            let validated: ObservatoryAgreeInput;
            try {
                validated = validateObservatoryAgreeInput(input);
            } catch {
                return throwError(
                    () =>
                        new ActionRequestFailure(diagnostic('invalid-input', 0))
                );
            }
            void validated;
            const url = [
                baseUrl.replace(/\/$/, ''),
                '/consents'.replace(/^\//, ''),
            ].join('/');
            return this.http
                .request<unknown>('POST', url, {
                    context: createActionRequestContext(REQUEST_POLICY).set(
                        OPERATION_ACCESS,
                        operationAccess
                    ),
                    headers: { Accept: 'application/json' },
                    observe: 'response',
                })
                .pipe(
                    map((response) => {
                        if (response.status !== 200)
                            throw new ActionRequestFailure(
                                diagnostic('invalid-response', response.status)
                            );
                        return decodeObservatoryAgreeResponse(response.body);
                    })
                );
        }).pipe(
            catchError((error: unknown) => {
                const failure =
                    error instanceof ActionRequestFailure
                        ? error
                        : new ActionRequestFailure(
                              error instanceof HttpErrorResponse
                                  ? decodeObservatoryAgreeFailure(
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
