import {
    DestroyRef,
    Service,
    computed,
    effect,
    inject,
    signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { requestPath as RecordNodeFacadeRequestPath } from '../../../../queries/observatory-inspect/src/observatory-inspect.source';
import { ActivatedRoute } from '@angular/router';
import { APPLICATION_SESSION } from '../../../../session';
import { ApplicationConnectivity } from '../../../../session/connectivity';
import { defer, of, type Observable } from 'rxjs';
import { ObservatoryInspectFacade as RecordNodeFacade } from '../../../../queries/observatory-inspect/src/observatory-inspect.facade';

// Valeur de route convertie par le type du paramètre (entier : forme
// décimale stricte et entier sûr) ; jugée ensuite par la lecture qui la
// consomme.
function routeValue(
    value: string | null,
    type: string
): string | number | null {
    if (
        value === null ||
        type !== 'integer' ||
        !/^(?:0|-?[1-9][0-9]*)$/.test(value)
    )
        return value;
    const integer = Number(value);
    return Number.isSafeInteger(integer) ? integer : value;
}

@Service({ autoProvided: false })
export class PageComposition {
    private readonly connectivity = inject(ApplicationConnectivity);
    private readonly session = inject(APPLICATION_SESSION);
    private readonly route = inject(ActivatedRoute);
    private readonly recordNotFound = signal(false);
    private readonly recordFacade = inject(RecordNodeFacade);

    constructor() {
        let previous = this.session.epoch();
        const reset = (): void => {};
        effect(() => {
            const epoch = this.session.epoch();
            if (epoch !== previous) {
                previous = epoch;
                reset();
            }
        });
        inject(DestroyRef).onDestroy(reset);
        this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
            const input = {
                instrumentId: routeValue(params.get('instrumentId'), 'uuid'),
            } as unknown as Parameters<typeof RecordNodeFacadeRequestPath>[0];
            try {
                RecordNodeFacadeRequestPath(input);
            } catch {
                this.recordNotFound.set(true);
                return;
            }
            this.recordNotFound.set(false);
            this.recordFacade.load(input);
        });
    }

    readonly absentText = Object.freeze({
        recordFields: 'Non renseigné',
    });
    readonly online = computed(() => this.connectivity.online());
    readonly record = Object.freeze({
        error: computed(() => this.recordFacade.error()?.statusCode),
        load: (
            input: Parameters<RecordNodeFacade['load']>[0]
        ): Observable<undefined> =>
            defer(() => {
                this.recordFacade.load(input);
                return of(undefined);
            }),
        record: computed(() => this.recordFacade.record()),
        reload: (
            input: Readonly<Record<string, never>>
        ): Observable<undefined> =>
            defer(() => {
                void input;
                this.recordFacade.reload();
                return of(undefined);
            }),
        state: computed(() =>
            this.recordNotFound() ? 'not-found' : this.recordFacade.state()
        ),
    });
}
