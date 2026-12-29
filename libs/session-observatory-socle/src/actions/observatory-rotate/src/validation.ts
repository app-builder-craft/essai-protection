class InvalidPayloadError extends Error {
    readonly code = 'INVALID_PAYLOAD';
    constructor(path: string, expected: string) {
        super(
            $localize`:Erreur de commande@@socle.error.request:La requête ne peut pas être traitée.`
        );
        this.name = 'InvalidPayloadError';
        void path;
        void expected;
    }
}

import type { ObservatoryRotateInput } from './models';

function invalid(path: string, expected: string): never {
    throw new InvalidPayloadError(path, expected);
}

const INPUT_FIELDS: ReadonlySet<string> = new Set<string>([
    'current_secret',
    'next_secret',
    'confirmation',
]);

export function validateObservatoryRotateInput(
    input: unknown
): ObservatoryRotateInput {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
        invalid('$', 'object');
    }
    const record = input as Readonly<Record<string, unknown>>;
    if (![Object.prototype, null].includes(Object.getPrototypeOf(record)))
        invalid('$', 'plain record');
    const keys = Reflect.ownKeys(record);
    if (keys.some((key) => typeof key !== 'string'))
        invalid('$', 'bounded own fields');
    for (const key of keys) {
        const entry = Object.getOwnPropertyDescriptor(record, key);
        if (!entry || !Object.hasOwn(entry, 'value') || !entry.enumerable)
            invalid('$', 'own data field');
    }
    for (const key of Object.keys(record)) {
        if (!INPUT_FIELDS.has(key)) invalid('$.' + key, 'declared field');
    }
    const entry0 = Object.getOwnPropertyDescriptor(record, 'current_secret');
    if (!entry0 || !Object.hasOwn(entry0, 'value') || !entry0.enumerable)
        invalid('$.current_secret', 'own data field');
    const value0 = entry0.value;
    if (typeof value0 !== 'string' || value0.trim().length === 0)
        invalid('$.current_secret', 'non-empty string');
    const entry1 = Object.getOwnPropertyDescriptor(record, 'next_secret');
    if (!entry1 || !Object.hasOwn(entry1, 'value') || !entry1.enumerable)
        invalid('$.next_secret', 'own data field');
    const value1 = entry1.value;
    if (typeof value1 !== 'string' || value1.trim().length === 0)
        invalid('$.next_secret', 'non-empty string');
    const entry2 = Object.getOwnPropertyDescriptor(record, 'confirmation');
    if (!entry2 || !Object.hasOwn(entry2, 'value') || !entry2.enumerable)
        invalid('$.confirmation', 'own data field');
    const value2 = entry2.value;
    if (typeof value2 !== 'string' || value2.trim().length === 0)
        invalid('$.confirmation', 'non-empty string');
    return {
        current_secret: value0,
        next_secret: value1,
        confirmation: value2,
    };
}
