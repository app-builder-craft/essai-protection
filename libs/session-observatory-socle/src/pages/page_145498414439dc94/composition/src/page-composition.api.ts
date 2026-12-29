import type { Signal } from '@angular/core';
import type { Observable } from 'rxjs';

import type { PageComposition } from './page-composition';

export const PAGE_COMPOSITION_API = [
    { path: 'absentText.catalogueRows', kind: 'constant' },
    { path: 'catalogue.error', kind: 'signal' },
    { path: 'catalogue.items', kind: 'signal' },
    { path: 'catalogue.load', kind: 'command' },
    { path: 'catalogue.pagination', kind: 'signal' },
    { path: 'catalogue.reload', kind: 'command' },
    { path: 'catalogue.state', kind: 'signal' },
    { path: 'online', kind: 'signal' },
] as const;

type PageDataPrimitive = null | undefined | void | boolean | number | string;
type Same<T> = (value: T) => T;
type IsData<T, Extra = never, Seen = never> = [T] extends [
    PageDataPrimitive | Extra,
]
    ? true
    : [Same<T>] extends [Seen]
      ? true
      : T extends PageDataPrimitive | Extra
        ? true
        : T extends (...args: never[]) => unknown
          ? false
          : T extends readonly (infer Item)[]
            ? IsData<Item, Extra, Seen | Same<T>>
            : T extends object
              ? false extends {
                    [Key in keyof T]-?: Key extends string
                        ? IsData<T[Key], Extra, Seen | Same<T>>
                        : false;
                }[keyof T]
                  ? false
                  : true
              : false;
type IsDataSignal<T> =
    T extends Signal<infer Value>
        ? 'set' extends keyof T
            ? false
            : 'update' extends keyof T
              ? false
              : IsData<Value>
        : false;
type IsCommand<T> = T extends (input: infer Input) => Observable<infer Output>
    ? 'subscribe' extends keyof T
        ? false
        : [IsData<Input, Blob>, IsData<Output>] extends [true, true]
          ? true
          : false
    : false;
type PageCompositionExact<Left, Right> = [Left] extends [Right]
    ? [Right] extends [Left]
        ? true
        : false
    : false;
type PageCompositionAssert<T extends true> = T;

export type PageCompositionApiProof = [
    PageCompositionAssert<
        PageCompositionExact<
            keyof PageComposition,
            'absentText' | 'catalogue' | 'online'
        >
    >,
    PageCompositionAssert<
        PageCompositionExact<
            keyof PageComposition['absentText'],
            'catalogueRows'
        >
    >,
    PageCompositionAssert<
        PageCompositionExact<
            keyof PageComposition['catalogue'],
            'error' | 'items' | 'load' | 'pagination' | 'reload' | 'state'
        >
    >,
    PageCompositionAssert<
        IsData<PageComposition['absentText']['catalogueRows']>
    >,
    PageCompositionAssert<IsDataSignal<PageComposition['catalogue']['error']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['catalogue']['items']>>,
    PageCompositionAssert<IsCommand<PageComposition['catalogue']['load']>>,
    PageCompositionAssert<
        IsDataSignal<PageComposition['catalogue']['pagination']>
    >,
    PageCompositionAssert<IsCommand<PageComposition['catalogue']['reload']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['catalogue']['state']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['online']>>,
];
