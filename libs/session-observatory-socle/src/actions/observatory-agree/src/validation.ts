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

import type { ObservatoryAgreeInput } from './models';

function invalid(path: string, expected: string): never {
    throw new InvalidPayloadError(path, expected);
}

const INPUT_FIELDS: ReadonlySet<string> = new Set<string>([]);

export function validateObservatoryAgreeInput(
    input: unknown
): ObservatoryAgreeInput {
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

    return {};
}
