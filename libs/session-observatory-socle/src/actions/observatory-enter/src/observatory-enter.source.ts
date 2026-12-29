import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injector, Service, inject } from '@angular/core';
import {
    createActionRequestContext,
    OBSERVATORY_SERVICE_API_URL,
    type ActionRequestRequestPolicy,
} from '../../../session';
import { catchError, defer, map, throwError, type Observable } from 'rxjs';
import type {
    ObservatoryEnterInput,
    ObservatoryEnterProjection,
    ObservatoryEnterInputRequestBody,
} from './models';
import {
    ActionRequestFailure,
    diagnostic,
    decodeObservatoryEnterResponse,
    decodeObservatoryEnterFailure,
} from './observatory-enter.decoder';
import { validateObservatoryEnterInput } from './validation';

const REQUEST_POLICY: ActionRequestRequestPolicy = {
    authentication: { mode: 'omit' },
};
@Service({ autoProvided: false })
export class ObservatoryEnterSource {
    private readonly http = inject(HttpClient);
    private readonly injector = inject(Injector);
    execute(
        input: ObservatoryEnterInput
    ): Observable<ObservatoryEnterProjection> {
        return defer(() => {
            let baseUrl: string;
            try {
                baseUrl = this.injector.get(OBSERVATORY_SERVICE_API_URL);
            } catch {
                return throwError(
                    () => new ActionRequestFailure(diagnostic('transport', 0))
                );
            }
            let validated: ObservatoryEnterInput;
            try {
                validated = validateObservatoryEnterInput(input);
            } catch {
                return throwError(
                    () =>
                        new ActionRequestFailure(diagnostic('invalid-input', 0))
                );
            }

            const body: ObservatoryEnterInputRequestBody = {
                ['identity']: validated['identity'],
                ['passphrase']: validated['passphrase'],
            };
            const url = [
                baseUrl.replace(/\/$/, ''),
                '/access'.replace(/^\//, ''),
            ].join('/');
            return this.http
                .request<unknown>('POST', url, {
                    body,
                    context: createActionRequestContext(REQUEST_POLICY),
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
                        return decodeObservatoryEnterResponse(response.body);
                    })
                );
        }).pipe(
            catchError((error: unknown) => {
                const failure =
                    error instanceof ActionRequestFailure
                        ? error
                        : new ActionRequestFailure(
                              error instanceof HttpErrorResponse
                                  ? decodeObservatoryEnterFailure(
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
