import { DestroyRef, Service, computed, effect, inject } from '@angular/core';
import { APPLICATION_SESSION } from '../../../../session';
import { ApplicationConnectivity } from '../../../../session/connectivity';
import { defer, of, type Observable } from 'rxjs';
import { ObservatoryCatalogueFacade as CatalogueNodeFacade } from '../../../../queries/observatory-catalogue/src/observatory-catalogue.facade';

@Service({ autoProvided: false })
export class PageComposition {
    private readonly connectivity = inject(ApplicationConnectivity);
    private readonly session = inject(APPLICATION_SESSION);
    private readonly catalogueFacade = inject(CatalogueNodeFacade);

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
        this.catalogueFacade.load({});
    }

    readonly absentText = Object.freeze({
        catalogueRows: 'Sans nom',
    });
    readonly catalogue = Object.freeze({
        error: computed(() => this.catalogueFacade.error()?.statusCode),
        items: computed(() => this.catalogueFacade.items()),
        load: (
            input: Parameters<CatalogueNodeFacade['load']>[0]
        ): Observable<undefined> =>
            defer(() => {
                this.catalogueFacade.load(input);
                return of(undefined);
            }),
        pagination: computed(() => this.catalogueFacade.pagination()),
        reload: (
            input: Readonly<Record<string, never>>
        ): Observable<undefined> =>
            defer(() => {
                void input;
                this.catalogueFacade.reload();
                return of(undefined);
            }),
        state: computed(() => this.catalogueFacade.state()),
    });
    readonly online = computed(() => this.connectivity.online());
}
