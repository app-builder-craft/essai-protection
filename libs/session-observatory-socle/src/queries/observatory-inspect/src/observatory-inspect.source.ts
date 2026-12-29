import {
    HttpClient,
    HttpContext,
    HttpErrorResponse,
} from '@angular/common/http';
import { Injector, Service, inject } from '@angular/core';
import {
    declareOperation,
    OPERATION_ACCESS,
} from '../../../session/operation-access';
const operationAccess = declareOperation({
    contract_id: 'observatory-api',
    service_id: 'observatory-service',
    operation_id: 'observatory-inspect',
    method: 'GET',
    path: '/instruments/{instrument_id}',
    security_scheme_id: 'observatory-bearer',
});
import {
    InvalidPayloadError,
    SKIP_AUTH,
    OBSERVATORY_SERVICE_API_URL,
} from '../../../session';
import { defer, map, throwError, type Observable } from 'rxjs';

import { decodeObservatoryInspectResponse } from './observatory-inspect.decoder';
import type {
    ObservatoryInspectInput,
    ObservatoryInspectProjection,
} from './models';

function joinUrl(baseUrl: string, path: string): string {
    return [baseUrl.replace(/\/$/, ''), path.replace(/^\//, '')].join('/');
}

function invalidInput(path: string, expected: string): never {
    throw new InvalidPayloadError(path, expected);
}

// Règle R0 d'une valeur de paramètre de chemin (décision T-C2, ADR 0108).
function pathParameterValueAdmitted(value = '') {
    if (value === '') return false;
    if (
        [...value].some(
            (char) => char < ' ' || (char >= '\u007f' && char <= '\u009f')
        )
    )
        return false;
    try {
        encodeURIComponent(value);
    } catch {
        return false;
    }
    const folded = value.normalize('NFKC');
    return folded !== '.' && folded !== '..' && !/[/\\%;]/.test(folded);
}

export function requestPath(input: ObservatoryInspectInput): string {
    let path = '/instruments/{instrument_id}';
    const parameter0 = input['instrumentId'];
    if (!(
        typeof parameter0 === 'string' &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
            parameter0
        )
    ))
        invalidInput('$.instrumentId', 'uuid');
    if (!pathParameterValueAdmitted(String(parameter0)))
        invalidInput('$.instrumentId', 'path segment');
    path = path.replace(
        '{instrument_id}',
        encodeURIComponent(String(parameter0))
    );
    return path;
}

@Service({ autoProvided: false })
export class ObservatoryInspectSource {
    private readonly http = inject(HttpClient);
    private readonly injector = inject(Injector);

    readAll(
        input: ObservatoryInspectInput
    ): Observable<ObservatoryInspectProjection> {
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
                .get<unknown>(joinUrl(baseUrl, requestPath(input)), { context })
                .pipe(map(decodeObservatoryInspectResponse));
        });
    }
}
