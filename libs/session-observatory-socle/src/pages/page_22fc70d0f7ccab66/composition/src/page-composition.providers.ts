import type { Provider } from '@angular/core';
import { ObservatoryRotateFacade as RotateNodeFacade } from '../../../../actions/observatory-rotate/src/observatory-rotate.facade';
import { ObservatoryRotateSource as RotateNodeSource } from '../../../../actions/observatory-rotate/src/observatory-rotate.source';

import { PageComposition } from './page-composition';

export const PAGE_COMPOSITION_PROVIDERS: readonly Provider[] = [
    RotateNodeSource,
    RotateNodeFacade,
    PageComposition,
];
