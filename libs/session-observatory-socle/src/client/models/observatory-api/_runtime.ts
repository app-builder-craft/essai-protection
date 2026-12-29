export interface Budget {
    depth: number;
    readonly answer: boolean;
}
export const newBudget = (answer = false): Budget => ({ depth: 0, answer });
export function invalid(): never {
    throw new ActionRequestFailure(diagnostic('invalid-response', 0));
}
export function take(budget: Budget): void {
    if (budget.depth > 500) invalid();
}
export function container<T>(budget: Budget, decode: () => T): T {
    take(budget);
    if (++budget.depth > 500) invalid();
    try {
        return decode();
    } finally {
        --budget.depth;
    }
}
export function freezeRecord<T extends object>(value: T): Readonly<T> {
    Object.setPrototypeOf(value, null);
    return Object.freeze(value);
}
export function asRecord(value: unknown): Readonly<Record<string, unknown>> {
    if (
        !value ||
        typeof value !== 'object' ||
        Array.isArray(value) ||
        ![Object.prototype, null].includes(Object.getPrototypeOf(value))
    )
        invalid();
    return value as Readonly<Record<string, unknown>>;
}
export function ownKeys(record: Readonly<Record<string, unknown>>): string[] {
    const keys = Reflect.ownKeys(record);
    if (
        keys.some(
            (key) =>
                typeof key !== 'string' ||
                !Object.getOwnPropertyDescriptor(record, key)?.enumerable
        )
    )
        invalid();
    return Object.keys(record);
}
export function readOwn(record: object, key: string): unknown {
    const entry = Object.getOwnPropertyDescriptor(record, key);
    if (!entry) return undefined;
    if (!Object.hasOwn(entry, 'value') || !entry.enumerable) invalid();
    return entry.value;
}
export function required<T>(
    record: Readonly<Record<string, unknown>>,
    key: string,
    budget: Budget,
    decode: (value: unknown, budget: Budget) => T
): T {
    const value = readOwn(record, key);
    if (value === undefined) invalid();
    return decode(value, budget);
}
export function decodeBoolean(value: unknown, budget: Budget): boolean {
    take(budget);
    if (typeof value !== 'boolean') invalid();
    return value;
}
export function decodeString(value: unknown, budget: Budget): string {
    take(budget);
    if (typeof value !== 'string') invalid();
    return value;
}
export function decodeInteger(value: unknown, budget: Budget): number {
    const number = decodeNumber(value, budget);
    if (!Number.isInteger(number)) invalid();
    return number;
}
export function decodeNull(value: unknown, budget: Budget): null {
    take(budget);
    if (value !== null) invalid();
    return null;
}
export function decodeArray<T>(
    value: unknown,
    budget: Budget,
    decode: (value: unknown, budget: Budget) => T
): readonly T[] {
    if (
        !Array.isArray(value) ||
        Object.getPrototypeOf(value) !== Array.prototype ||
        Reflect.ownKeys(value).length !== value.length + 1
    )
        invalid();
    return container(budget, () => {
        const items: T[] = [];
        for (let index = 0; index < value.length; index++) {
            const entry = Object.getOwnPropertyDescriptor(value, String(index));
            if (!entry || !Object.hasOwn(entry, 'value') || !entry.enumerable)
                invalid();
            items.push(decode(entry.value, budget));
        }
        return Object.freeze(items);
    });
}
export function decodeNumber(value: unknown, budget: Budget): number {
    take(budget);
    if (typeof value !== 'number' || !Number.isFinite(value)) invalid();
    return value;
}
export function text(value: string): string {
    return value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
}
export function diagnostic(
    kind: ActionRequestDiagnostic['kind'],
    status: number,
    message?: string,
    fields: Readonly<Record<string, readonly string[]>> = Object.freeze(
        Object.create(null)
    )
): ActionRequestDiagnostic {
    const normalized: Record<string, readonly string[]> = Object.create(null);
    const record = asRecord(fields);
    const keys = ownKeys(record);
    for (const key of keys) {
        const value = readOwn(record, key);
        if (!Array.isArray(value)) invalid();
        const messages: string[] = [];
        for (let index = 0; index < value.length; index++) {
            const entry = readOwn(value, String(index));
            if (typeof entry !== 'string') invalid();
            messages.push(text(entry));
        }
        Object.defineProperty(normalized, key, {
            value: Object.freeze(messages),
            enumerable: true,
        });
    }
    const category = [
        'request',
        'fields',
        'unauthenticated',
        'forbidden',
        'transport',
        'invalid-response',
        'invalid-input',
    ].includes(kind)
        ? kind
        : 'invalid-response';
    const code =
        Number.isInteger(status) && status >= 0 && status <= 599 ? status : 0;
    return freezeRecord({
        kind: category,
        status: code,
        message: message
            ? text(message)
            : $localize`:Erreur de commande@@socle.error.request:La requête ne peut pas être traitée.`,
        fields: Object.freeze(normalized),
    });
}
export class ActionRequestFailure extends Error {
    readonly code = 'ACTION_REQUEST_FAILURE';
    readonly #diagnostic: ActionRequestDiagnostic;
    constructor(value: ActionRequestDiagnostic) {
        super(
            $localize`:Erreur de commande@@socle.error.request:La requête ne peut pas être traitée.`
        );
        this.name = 'ActionRequestFailure';
        this.#diagnostic = value;
    }
    get diagnostic(): ActionRequestDiagnostic {
        return this.#diagnostic;
    }
}
export function optional<T>(
    record: Readonly<Record<string, unknown>>,
    key: string,
    budget: Budget,
    decode: (value: unknown, budget: Budget) => T
): T | undefined {
    const value = readOwn(record, key);
    return value === undefined ? undefined : decode(value, budget);
}
export interface ActionRequestDiagnostic {
    readonly kind:
        | 'request'
        | 'fields'
        | 'unauthenticated'
        | 'forbidden'
        | 'transport'
        | 'invalid-response'
        | 'invalid-input';
    readonly status: number;
    readonly message: string;
    readonly fields: Readonly<Record<string, readonly string[]>>;
}
