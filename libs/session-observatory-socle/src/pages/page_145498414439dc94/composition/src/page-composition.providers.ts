import type { Provider } from '@angular/core';
import { ObservatoryCatalogueFacade as CatalogueNodeFacade } from '../../../../queries/observatory-catalogue/src/observatory-catalogue.facade';
import { ObservatoryCatalogueSource as CatalogueNodeSource } from '../../../../queries/observatory-catalogue/src/observatory-catalogue.source';

import { PageComposition } from './page-composition';

export const PAGE_COMPOSITION_PROVIDERS: readonly Provider[] = [
    CatalogueNodeSource,
    CatalogueNodeFacade,
    PageComposition,
];
