import {
    mapReadModel,
    decodeWireRecord,
    type Projection as ObservatoryInspectRead,
} from '../models/observatory-api/observatory-instrument-sheet';
import {
    HttpClient,
    HttpContext,
    HttpErrorResponse,
} from '@angular/common/http';
import {
    Injector,
    Service,
    inject,
    computed,
    effect,
    signal,
} from '@angular/core';
import {
    declareOperation,
    OPERATION_ACCESS,
} from '../../session/operation-access';
import {
    InvalidPayloadError,
    SKIP_AUTH,
    OBSERVATORY_SERVICE_API_URL,
    APPLICATION_SESSION,
} from '../../session';
import { defer, map, throwError, type Observable, catchError } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
export type { JsonValue } from '../models/observatory-api/observatory-instrument-sheet';
export type { ReadWire as ObservatoryInstrumentSheet } from '../models/observatory-api/observatory-instrument-sheet';
export type { Projection as ObservatoryInspectRead } from '../models/observatory-api/observatory-instrument-sheet';
export interface ObservatoryInspectInput {
    readonly instrumentId: string;
}
export function decodeObservatoryInspectResponse(
    payload: unknown
): ObservatoryInspectRead {
    const result = payload;
    return mapReadModel(decodeWireRecord(result, '$'));
}
const operationAccess = declareOperation({
    contract_id: 'observatory-api',
    service_id: 'observatory-service',
    operation_id: 'observatory-inspect',
    method: 'GET',
    path: '/instruments/{instrument_id}',
    security_scheme_id: 'observatory-bearer',
});
function joinUrl(baseUrl: string, path: string): string {
    return [baseUrl.replace(/\/$/, ''), path.replace(/^\//, '')].join('/');
}
function invalidInput(path: string, expected: string): never {
    throw new InvalidPayloadError(path, expected);
}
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
    ): Observable<ObservatoryInspectRead> {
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
interface QueryParams {
    readonly request: number;
    readonly input: ObservatoryInspectInput;
}
class SessionQueryFailure extends Error {
    readonly code = 'QUERY_FAILURE';
    constructor(
        readonly statusCode: number,
        readonly epoch: number
    ) {
        super(
            $localize`:Erreur de lecture@@socle.error.read:La lecture ne peut pas être effectuée.`
        );
        this.name = 'SessionQueryFailure';
    }
}
export type ObservatoryInspectState =
    'idle' | 'loading' | 'success' | 'empty' | 'error' | 'reloading';
@Service({ autoProvided: false })
export class ObservatoryInspectFacade {
    private readonly source = inject(ObservatoryInspectSource);
    private readonly session = inject(APPLICATION_SESSION);
    private requests = 0;
    private readonly params = signal<QueryParams | undefined>(undefined);
    private readonly lastResolved = signal<
        | { readonly epoch: number; readonly value: ObservatoryInspectRead }
        | undefined
    >(undefined);
    private readonly resource = rxResource({
        params: () => {
            const epoch = this.session.epoch();
            const input = this.params();
            return !this.session.connected() || input === undefined
                ? undefined
                : { input, epoch };
        },
        stream: ({ params }) =>
            defer(() => this.source.readAll(params.input.input)).pipe(
                map((value) => {
                    if (params.epoch !== this.session.epoch())
                        throw new SessionQueryFailure(0, params.epoch);
                    const resolved = Object.freeze({
                        epoch: params.epoch,
                        value,
                    });
                    this.lastResolved.set(resolved);
                    return resolved;
                }),
                catchError((error: unknown) => {
                    this.lastResolved.set(undefined);
                    return throwError(() =>
                        error instanceof SessionQueryFailure
                            ? error
                            : new SessionQueryFailure(
                                  error instanceof HttpErrorResponse &&
                                      Number.isInteger(error.status) &&
                                      error.status >= 0 &&
                                      error.status <= 599
                                      ? error.status
                                      : 0,
                                  params.epoch
                              )
                    );
                })
            ),
    });
    readonly value = computed(() => {
        if (!this.session.connected() || !this.resource.hasValue())
            return undefined;
        const value = this.resource.value();
        return value.epoch === this.session.epoch() ? value.value : undefined;
    });
    private readonly retained = computed(() => {
        const value = this.lastResolved();
        return this.session.connected() && value?.epoch === this.session.epoch()
            ? value?.value
            : undefined;
    });
    readonly isLoading = this.resource.isLoading;
    readonly status = this.resource.status;
    readonly record = computed(() => this.value() ?? this.retained());
    readonly error = computed(() => {
        const error = this.resource.error();
        return error instanceof SessionQueryFailure &&
            error.epoch === this.session.epoch()
            ? error
            : undefined;
    });
    readonly state = computed<ObservatoryInspectState>(() => {
        if (!this.session.connected()) return 'idle';
        const status = this.status();
        return status === 'resolved' || status === 'local'
            ? this.record() === undefined
                ? 'empty'
                : 'success'
            : status;
    });
    constructor() {
        effect(() => {
            if (this.lastResolved()?.epoch !== this.session.epoch())
                this.lastResolved.set(undefined);
        });
    }
    load(input: ObservatoryInspectInput): void {
        this.params.set({ request: ++this.requests, input });
    }
    reload(): void {
        if (this.resource.reload()) return;
        this.params.update(
            (asked) => asked && { ...asked, request: ++this.requests }
        );
    }
}
