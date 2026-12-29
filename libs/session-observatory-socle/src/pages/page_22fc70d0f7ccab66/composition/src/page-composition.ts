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
import { ObservatoryRotateFacade as RotateNodeFacade } from '../../../../actions/observatory-rotate/src/observatory-rotate.facade';

@Service({ autoProvided: false })
export class PageComposition {
    private readonly connectivity = inject(ApplicationConnectivity);
    private readonly session = inject(APPLICATION_SESSION);
    private readonly router = inject(Router);
    private readonly rotateFacade = inject(RotateNodeFacade);
    private readonly rotateSessionError = signal<
        | {
              readonly kind: 'invalid-response';
              readonly status: number;
              readonly message: string;
              readonly fields: Readonly<Record<string, readonly string[]>>;
          }
        | undefined
    >(undefined);
    private readonly rotateAuthorized = computed(() => true);

    constructor() {
        let previous = this.session.epoch();
        const reset = (): void => {
            this.rotateFacade.reset();
            this.rotateSessionError.set(undefined);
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

    readonly online = computed(() => this.connectivity.online());
    readonly rotate = Object.freeze({
        authorized: computed(() => this.rotateAuthorized()),
        deniedBehavior: null,
        error: computed(
            () => this.rotateSessionError() ?? this.rotateFacade.error()
        ),
        fieldErrors: computed<Readonly<Record<string, readonly string[]>>>(
            () => this.rotateFacade.error()?.fields ?? Object.freeze({})
        ),
        result: computed(() => undefined),
        state: computed(() =>
            this.rotateSessionError() ? 'error' : this.rotateFacade.state()
        ),
        submit: (
            input: Parameters<RotateNodeFacade['submit']>[0]
        ): Observable<void> =>
            defer(() => {
                const epoch = this.session.epoch();
                this.rotateSessionError.set(undefined);
                return this.rotateFacade.submit(input).pipe(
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
                            'renew',
                            {
                                page_id: 'page_22fc70d0f7ccab66',
                                action_id: 'rotate',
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
                        if (this.rotateFacade.state() === 'success')
                            this.rotateSessionError.set(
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
}
