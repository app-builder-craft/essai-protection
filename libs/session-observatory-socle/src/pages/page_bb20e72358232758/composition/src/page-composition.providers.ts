import type { Provider } from '@angular/core';
import { ObservatoryInspectFacade as RecordNodeFacade } from '../../../../queries/observatory-inspect/src/observatory-inspect.facade';
import { ObservatoryInspectSource as RecordNodeSource } from '../../../../queries/observatory-inspect/src/observatory-inspect.source';

import { PageComposition } from './page-composition';

export const PAGE_COMPOSITION_PROVIDERS: readonly Provider[] = [
    RecordNodeSource,
    RecordNodeFacade,
    PageComposition,
];
