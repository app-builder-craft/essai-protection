import type { Provider } from '@angular/core';
import { ObservatoryAgreeFacade as AgreeNodeFacade } from '../../../../actions/observatory-agree/src/observatory-agree.facade';
import { ObservatoryAgreeSource as AgreeNodeSource } from '../../../../actions/observatory-agree/src/observatory-agree.source';

import { PageComposition } from './page-composition';

export const PAGE_COMPOSITION_PROVIDERS: readonly Provider[] = [
    AgreeNodeSource,
    AgreeNodeFacade,
    PageComposition,
];
