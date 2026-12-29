import {
    mapReadModel,
    decodeWireRecord,
    asRecord,
    invalid,
    type Projection as ObservatoryCatalogueRead,
} from '../models/observatory-api/observatory-item';
import {
    ServerResponseError,
    InvalidPayloadError,
    SKIP_AUTH,
    OBSERVATORY_SERVICE_API_URL,
    APPLICATION_SESSION,
} from '../../session';
import {
    HttpClient,
    HttpContext,
    HttpErrorResponse,
    HttpParams,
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
import { defer, map, throwError, type Observable, catchError } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
export type { ReadWire as ObservatoryItem } from '../models/observatory-api/observatory-item';
export type { Projection as ObservatoryCatalogueRead } from '../models/observatory-api/observatory-item';
export interface ObservatoryCatalogueInput {
    readonly page?: number;
}
export function decodeObservatoryCatalogueResponse(
    payload: unknown
): readonly ObservatoryCatalogueRead[] {
    const envelope = asRecord(payload, '$');
    const error = envelope['error'];
    const message = envelope['message'];
    if (typeof error !== 'boolean') invalid('$.error', 'boolean');
    if (typeof message !== 'string') invalid('$.message', 'string');
    if (error) throw new ServerResponseError(message);
    const result = envelope['data'];
    const collection = asRecord(result, '$.data')['items'];
    if (!Array.isArray(collection)) invalid('$.data.items', 'array');
    return Object.freeze(
        collection.map((item, index) =>
            mapReadModel(decodeWireRecord(item, '$.data.items' + `[${index}]`))
        )
    );
}
const operationAccess = declareOperation({
    contract_id: 'observatory-api',
    service_id: 'observatory-service',
    operation_id: 'observatory-catalogue',
    method: 'GET',
    path: '/items',
    security_scheme_id: 'observatory-bearer',
});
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
    ): Observable<readonly ObservatoryCatalogueRead[]> {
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
interface QueryParams {
    readonly request: number;
    readonly input: ObservatoryCatalogueInput;
}
const NO_ROWS: readonly ObservatoryCatalogueRead[] = Object.freeze([]);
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
export type ObservatoryCatalogueState =
    'idle' | 'loading' | 'success' | 'empty' | 'error' | 'reloading';
@Service({ autoProvided: false })
export class ObservatoryCatalogueFacade {
    private readonly source = inject(ObservatoryCatalogueSource);
    private readonly session = inject(APPLICATION_SESSION);
    private requests = 0;
    private readonly params = signal<QueryParams | undefined>(undefined);
    private readonly lastResolved = signal<
        | {
              readonly epoch: number;
              readonly value: readonly ObservatoryCatalogueRead[];
          }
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
                    // D-X5-6 : seul mécanisme d'effacement ; en échec, la ressource
                    // n'a plus de valeur et rien n'est retenu.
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
    readonly items = computed(() => this.value() ?? this.retained() ?? NO_ROWS);
    readonly pagination = computed(() => undefined);
    readonly error = computed(() => {
        const error = this.resource.error();
        return error instanceof SessionQueryFailure &&
            error.epoch === this.session.epoch()
            ? error
            : undefined;
    });
    readonly state = computed<ObservatoryCatalogueState>(() => {
        if (!this.session.connected()) return 'idle';
        const status = this.status();
        return status === 'resolved' || status === 'local'
            ? this.items().length
                ? 'success'
                : 'empty'
            : status;
    });
    constructor() {
        effect(() => {
            if (this.lastResolved()?.epoch !== this.session.epoch())
                this.lastResolved.set(undefined);
        });
    }
    load(input: ObservatoryCatalogueInput): void {
        this.params.set({ request: ++this.requests, input });
    }
    reload(): void {
        if (this.resource.reload()) return;
        this.params.update(
            (asked) => asked && { ...asked, request: ++this.requests }
        );
    }
}
