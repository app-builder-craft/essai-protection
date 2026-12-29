import {
    HttpClient,
    HttpContext,
    HttpErrorResponse,
    HttpParams,
} from '@angular/common/http';
import { Injector, Service, inject } from '@angular/core';
import {
    declareOperation,
    OPERATION_ACCESS,
} from '../../../session/operation-access';
const operationAccess = declareOperation({
    contract_id: 'observatory-api',
    service_id: 'observatory-service',
    operation_id: 'observatory-catalogue',
    method: 'GET',
    path: '/items',
    security_scheme_id: 'observatory-bearer',
});
import {
    InvalidPayloadError,
    SKIP_AUTH,
    OBSERVATORY_SERVICE_API_URL,
} from '../../../session';
import { defer, map, throwError, type Observable } from 'rxjs';

import { decodeObservatoryCatalogueResponse } from './observatory-catalogue.decoder';
import type {
    ObservatoryCatalogueInput,
    ObservatoryCataloguePage,
} from './models';

function joinUrl(baseUrl: string, path: string): string {
    return [baseUrl.replace(/\/$/, ''), path.replace(/^\//, '')].join('/');
}

function invalidInput(path: string, expected: string): never {
    throw new InvalidPayloadError(path, expected);
}

function requestParams(input: ObservatoryCatalogueInput): HttpParams {
    let params = new HttpParams();
    const parameter0 = input['page'];
    if (parameter0 !== undefined) {
        if (typeof parameter0 !== 'number' || !Number.isSafeInteger(parameter0))
            invalidInput('$.page', 'integer');
        if (parameter0 < 1) invalidInput('$.page', 'minimum 1');
        params = params.set('page', String(parameter0));
    }
    return params;
}

@Service({ autoProvided: false })
export class ObservatoryCatalogueSource {
    private readonly http = inject(HttpClient);
    private readonly injector = inject(Injector);

    readAll(
        input: ObservatoryCatalogueInput
    ): Observable<ObservatoryCataloguePage> {
        return defer(() => {
            let baseUrl: string;
            try {
                baseUrl = this.injector.get(OBSERVATORY_SERVICE_API_URL);
            } catch {
                return throwError(
                    () =>
                        new HttpErrorResponse({
                            status: 0,
                            statusText: 'Service address unavailable',
                        })
                );
            }
            const context = new HttpContext()
                .set(SKIP_AUTH, false)
                .set(OPERATION_ACCESS, operationAccess);
            return this.http
                .get<unknown>(joinUrl(baseUrl, '/items'), {
                    context,
                    params: requestParams(input),
                })
                .pipe(map(decodeObservatoryCatalogueResponse));
        });
    }
}
