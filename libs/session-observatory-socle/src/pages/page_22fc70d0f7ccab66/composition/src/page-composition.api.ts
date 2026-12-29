import type { Signal } from '@angular/core';
import type { Observable } from 'rxjs';

import type { PageComposition } from './page-composition';

export const PAGE_COMPOSITION_API = [
    { path: 'online', kind: 'signal' },
    { path: 'rotate.authorized', kind: 'signal' },
    { path: 'rotate.deniedBehavior', kind: 'constant' },
    { path: 'rotate.error', kind: 'signal' },
    { path: 'rotate.fieldErrors', kind: 'signal' },
    { path: 'rotate.result', kind: 'signal' },
    { path: 'rotate.state', kind: 'signal' },
    { path: 'rotate.submit', kind: 'command' },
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
        PageCompositionExact<keyof PageComposition, 'online' | 'rotate'>
    >,
    PageCompositionAssert<
        PageCompositionExact<
            keyof PageComposition['rotate'],
            | 'authorized'
            | 'deniedBehavior'
            | 'error'
            | 'fieldErrors'
            | 'result'
            | 'state'
            | 'submit'
        >
    >,
    PageCompositionAssert<IsDataSignal<PageComposition['online']>>,
    PageCompositionAssert<
        IsDataSignal<PageComposition['rotate']['authorized']>
    >,
    PageCompositionAssert<IsData<PageComposition['rotate']['deniedBehavior']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['rotate']['error']>>,
    PageCompositionAssert<
        IsDataSignal<PageComposition['rotate']['fieldErrors']>
    >,
    PageCompositionAssert<IsDataSignal<PageComposition['rotate']['result']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['rotate']['state']>>,
    PageCompositionAssert<IsCommand<PageComposition['rotate']['submit']>>,
];
