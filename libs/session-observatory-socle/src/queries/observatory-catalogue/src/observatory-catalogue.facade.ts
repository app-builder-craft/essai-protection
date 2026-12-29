/// <reference types="@angular/localize" />
import { Service, computed, effect, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, defer, map, throwError } from 'rxjs';
import { APPLICATION_SESSION } from '../../../session';
import { ObservatoryCatalogueSource } from './observatory-catalogue.source';
import type {
    ObservatoryCataloguePage,
    ObservatoryCatalogueInput,
} from './models';

interface QueryParams {
    readonly request: number;
    readonly input: ObservatoryCatalogueInput;
}
// Repli vide partagé et gelé (X5 C4, F-d) : jamais un tableau neuf mutable.
const NO_ROWS: readonly ObservatoryCataloguePage['items'][number][] =
    Object.freeze([]);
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
        | { readonly epoch: number; readonly value: ObservatoryCataloguePage }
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
    readonly page = computed(() => this.value() ?? this.retained());
    readonly items = computed(() => this.page()?.items ?? NO_ROWS);
    // Pagination sans les lignes, construite puis gelée (X5 C4, F-d).
    readonly pagination = computed(() => {
        const page = this.page();
        return page === undefined
            ? undefined
            : Object.freeze({
                  currentPage: page.currentPage,
                  lastPage: page.lastPage,
                  pageSize: page.pageSize,
                  totalItems: page.totalItems,
              });
    });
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
