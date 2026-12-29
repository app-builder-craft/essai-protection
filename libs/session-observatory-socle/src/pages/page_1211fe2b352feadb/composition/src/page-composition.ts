import {
    DestroyRef,
    Service,
    computed,
    effect,
    inject,
    signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { APPLICATION_SESSION } from '../../../../session';
import { ApplicationConnectivity } from '../../../../session/connectivity';
import { catchError, defer, map, tap, throwError, type Observable } from 'rxjs';
import { ObservatoryAgreeFacade as AgreeNodeFacade } from '../../../../actions/observatory-agree/src/observatory-agree.facade';

@Service({ autoProvided: false })
export class PageComposition {
    private readonly connectivity = inject(ApplicationConnectivity);
    private readonly session = inject(APPLICATION_SESSION);
    private readonly router = inject(Router);
    private readonly agreeFacade = inject(AgreeNodeFacade);
    private readonly agreeSessionError = signal<
        | {
              readonly kind: 'invalid-response';
              readonly status: number;
              readonly message: string;
              readonly fields: Readonly<Record<string, readonly string[]>>;
          }
        | undefined
    >(undefined);
    private readonly agreeAuthorized = computed(() => true);

    constructor() {
        let previous = this.session.epoch();
        const reset = (): void => {
            this.agreeFacade.reset();
            this.agreeSessionError.set(undefined);
        };
        effect(() => {
            const epoch = this.session.epoch();
            if (epoch !== previous) {
                previous = epoch;
                reset();
            }
        });
        inject(DestroyRef).onDestroy(reset);
    }

    readonly agree = Object.freeze({
        authorized: computed(() => this.agreeAuthorized()),
        deniedBehavior: null,
        error: computed(
            () => this.agreeSessionError() ?? this.agreeFacade.error()
        ),
        fieldErrors: computed<Readonly<Record<string, readonly string[]>>>(
            () => this.agreeFacade.error()?.fields ?? Object.freeze({})
        ),
        result: computed(() => undefined),
        state: computed(() =>
            this.agreeSessionError() ? 'error' : this.agreeFacade.state()
        ),
        submit: (
            input: Parameters<AgreeNodeFacade['submit']>[0]
        ): Observable<void> =>
            defer(() => {
                const epoch = this.session.epoch();
                this.agreeSessionError.set(undefined);
                return this.agreeFacade.submit(input).pipe(
                    tap((result) => {
                        if (this.session.epoch() !== epoch)
                            throw new Error('PAGE_SESSION_CHANGED');
                        const canonical: Record<string, unknown> =
                            Object.create(null);
                        if (result['error'] !== undefined)
                            Object.defineProperty(canonical, 'error', {
                                value: result['error'],
                                enumerable: true,
                            });
                        if (result['message'] !== undefined)
                            Object.defineProperty(canonical, 'message', {
                                value: result['message'],
                                enumerable: true,
                            });
                        if (result['data'] !== undefined)
                            Object.defineProperty(canonical, 'data', {
                                value: result['data'],
                                enumerable: true,
                            });
                        const destination = this.session.complete(
                            'review',
                            {
                                page_id: 'page_1211fe2b352feadb',
                                action_id: 'agree',
                                response_status: 200,
                                result_model_id: 'observatory-command-result',
                            },
                            canonical,
                            epoch
                        );
                        void this.router.navigateByUrl(destination, {
                            replaceUrl: true,
                        });
                    }),
                    map(() => undefined),
                    catchError(() => {
                        if (this.agreeFacade.state() === 'success')
                            this.agreeSessionError.set(
                                Object.freeze({
                                    kind: 'invalid-response',
                                    status: 200,
                                    message: $localize`:Échec de l’établissement de la session@@socle.error.establish:La session ne peut pas être établie.`,
                                    fields: Object.freeze({}),
                                })
                            );
                        return throwError(
                            () => new Error('PAGE_SESSION_ACTION_FAILED')
                        );
                    })
                );
            }),
    });
    readonly online = computed(() => this.connectivity.online());
}
