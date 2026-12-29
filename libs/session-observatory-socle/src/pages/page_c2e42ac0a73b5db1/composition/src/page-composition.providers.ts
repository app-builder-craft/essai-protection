import type { Provider } from '@angular/core';
import { ObservatoryEnterFacade as EnterNodeFacade } from '../../../../actions/observatory-enter/src/observatory-enter.facade';
import { ObservatoryEnterSource as EnterNodeSource } from '../../../../actions/observatory-enter/src/observatory-enter.source';

import { PageComposition } from './page-composition';

export const PAGE_COMPOSITION_PROVIDERS: readonly Provider[] = [
    EnterNodeSource,
    EnterNodeFacade,
    PageComposition,
];
