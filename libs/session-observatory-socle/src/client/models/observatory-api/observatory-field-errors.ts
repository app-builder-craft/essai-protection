import * as response from './_runtime';
export interface ObservatoryFieldErrors {
    readonly [key: string]: readonly string[];
}
export function decodeModelObservatoryFieldErrors(
    value: unknown,
    budget: response.Budget
): ObservatoryFieldErrors {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>([]);
        const extras: Record<string, readonly string[]> = Object.create(null);
        const extraKeys = keys.filter((key) => !known.has(key));
        for (const key of extraKeys)
            Object.defineProperty(extras, key, {
                value: response.decodeArray(
                    response.readOwn(record, key),
                    budget,
                    (item, next) => response.decodeString(item, next)
                ),
                enumerable: true,
            });

        return response.freezeRecord({
            ...extras,
        });
    });
}
