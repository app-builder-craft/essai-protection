import type { Signal } from '@angular/core';
import type { Observable } from 'rxjs';

import type { PageComposition } from './page-composition';

export const PAGE_COMPOSITION_API = [
    { path: 'enter.authorized', kind: 'signal' },
    { path: 'enter.deniedBehavior', kind: 'constant' },
    { path: 'enter.error', kind: 'signal' },
    { path: 'enter.fieldErrors', kind: 'signal' },
    { path: 'enter.result', kind: 'signal' },
    { path: 'enter.state', kind: 'signal' },
    { path: 'enter.submit', kind: 'command' },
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
        PageCompositionExact<keyof PageComposition, 'enter' | 'online'>
    >,
    PageCompositionAssert<
        PageCompositionExact<
            keyof PageComposition['enter'],
            | 'authorized'
            | 'deniedBehavior'
            | 'error'
            | 'fieldErrors'
            | 'result'
            | 'state'
            | 'submit'
        >
    >,
    PageCompositionAssert<IsDataSignal<PageComposition['enter']['authorized']>>,
    PageCompositionAssert<IsData<PageComposition['enter']['deniedBehavior']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['enter']['error']>>,
    PageCompositionAssert<
        IsDataSignal<PageComposition['enter']['fieldErrors']>
    >,
    PageCompositionAssert<IsDataSignal<PageComposition['enter']['result']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['enter']['state']>>,
    PageCompositionAssert<IsCommand<PageComposition['enter']['submit']>>,
    PageCompositionAssert<IsDataSignal<PageComposition['online']>>,
];
