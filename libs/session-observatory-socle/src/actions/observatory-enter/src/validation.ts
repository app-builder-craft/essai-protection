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

import type { ObservatoryEnterInput } from './models';

function invalid(path: string, expected: string): never {
    throw new InvalidPayloadError(path, expected);
}

const INPUT_FIELDS: ReadonlySet<string> = new Set<string>([
    'identity',
    'passphrase',
]);

export function validateObservatoryEnterInput(
    input: unknown
): ObservatoryEnterInput {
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
    const entry0 = Object.getOwnPropertyDescriptor(record, 'identity');
    if (!entry0 || !Object.hasOwn(entry0, 'value') || !entry0.enumerable)
        invalid('$.identity', 'own data field');
    const value0 = entry0.value;
    if (typeof value0 !== 'string' || value0.trim().length === 0)
        invalid('$.identity', 'non-empty string');
    const entry1 = Object.getOwnPropertyDescriptor(record, 'passphrase');
    if (!entry1 || !Object.hasOwn(entry1, 'value') || !entry1.enumerable)
        invalid('$.passphrase', 'own data field');
    const value1 = entry1.value;
    if (typeof value1 !== 'string' || value1.trim().length === 0)
        invalid('$.passphrase', 'non-empty string');
    return {
        identity: value0,
        passphrase: value1,
    };
}
