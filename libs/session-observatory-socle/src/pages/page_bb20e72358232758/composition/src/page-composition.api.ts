import type { Signal } from '@angular/core';
import type { Observable } from 'rxjs';

import type { PageComposition } from './page-composition';

export const PAGE_COMPOSITION_API = [
    { path: 'absentText.recordFields', kind: 'constant' },
    { path: 'online', kind: 'signal' },
    { path: 'record.error', kind: 'signal' },
    { path: 'record.load', kind: 'command' },
    { path: 'record.record', kind: 'signal' },
    { path: 'record.reload', kind: 'command' },
    { path: 'record.state', kind: 'signal' },
] as const;

type PageDataPrimitive = null | undefined | void | boolean | number | string;
type PageJsonData =
    | null
    | boolean
    | number
    | string
    | readonly PageJsonData[]
    | { readonly [key: string]: PageJsonData };
type Same<T> = (value: T) => T;
type IsData<T, Extra = never, Seen = never> = [T] extends [
    PageDataPrimitive | Extra,
]
    ? true
    : [T] extends [PageJsonData | undefined]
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
            'absentText' | 'online' | 'record'
        >
    >,
    PageCompositionAssert<
        PageCompositionExact<
            keyof PageComposition['absentText'],
            'recordFields'
        >
    >,
    PageCompositionAssert<
        PageCompositionExact<
            keyof PageComposition['record'],
            'error' | 'load' | 'record' | 'reload' | 'state'
        >
    >,
    PageCompositionAssert<
        IsData<PageComposition['absentText']['recordFields']>
    >,
    PageCompositionAssert<IsDataSignal<PageComposition['online']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['record']['error']>>,
    PageCompositionAssert<IsCommand<PageComposition['record']['load']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['record']['record']>>,
    PageCompositionAssert<IsCommand<PageComposition['record']['reload']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['record']['state']>>,
];
