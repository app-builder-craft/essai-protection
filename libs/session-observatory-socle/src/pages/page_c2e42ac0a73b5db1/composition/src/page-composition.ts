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
import { ObservatoryEnterFacade as EnterNodeFacade } from '../../../../actions/observatory-enter/src/observatory-enter.facade';

@Service({ autoProvided: false })
export class PageComposition {
    private readonly connectivity = inject(ApplicationConnectivity);
    private readonly session = inject(APPLICATION_SESSION);
    private readonly router = inject(Router);
    private readonly enterFacade = inject(EnterNodeFacade);
    private readonly enterSessionError = signal<
        | {
              readonly kind: 'invalid-response';
              readonly status: number;
              readonly message: string;
              readonly fields: Readonly<Record<string, readonly string[]>>;
          }
        | undefined
    >(undefined);
    private readonly enterAuthorized = computed(() => true);

    constructor() {
        let previous = this.session.epoch();
        const reset = (): void => {
            this.enterFacade.reset();
            this.enterSessionError.set(undefined);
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

    readonly enter = Object.freeze({
        authorized: computed(() => this.enterAuthorized()),
        deniedBehavior: null,
        error: computed(
            () => this.enterSessionError() ?? this.enterFacade.error()
        ),
        fieldErrors: computed<Readonly<Record<string, readonly string[]>>>(
            () => this.enterFacade.error()?.fields ?? Object.freeze({})
        ),
        result: computed(() => undefined),
        state: computed(() =>
            this.enterSessionError() ? 'error' : this.enterFacade.state()
        ),
        submit: (
            input: Parameters<EnterNodeFacade['submit']>[0]
        ): Observable<void> =>
            defer(() => {
                const epoch = this.session.epoch();
                this.enterSessionError.set(undefined);
                return this.enterFacade.submit(input).pipe(
                    tap((result) => {
                        if (this.session.epoch() !== epoch)
                            throw new Error('PAGE_SESSION_CHANGED');
                        const canonical: Record<string, unknown> =
                            Object.create(null);
                        if (result['credential'] !== undefined)
                            Object.defineProperty(canonical, 'credential', {
                                value: result['credential'],
                                enumerable: true,
                            });
                        if (result['member'] !== undefined)
                            Object.defineProperty(canonical, 'member', {
                                value: result['member'],
                                enumerable: true,
                            });
                        if (result['challenge'] !== undefined)
                            Object.defineProperty(canonical, 'challenge', {
                                value: result['challenge'],
                                enumerable: true,
                            });
                        const destination = this.session.establish(
                            {
                                page_id: 'page_c2e42ac0a73b5db1',
                                action_id: 'enter',
                                response_status: 200,
                                result_model_id: 'observatory-session-result',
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
                        if (this.enterFacade.state() === 'success')
                            this.enterSessionError.set(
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
