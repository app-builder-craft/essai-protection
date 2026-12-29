import * as response from './_runtime';
export interface ObservatoryUnauthenticated {
    readonly message: string;
}
export function decodeObservatoryUnauthenticatedField0(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeModelObservatoryUnauthenticated(
    value: unknown,
    budget: response.Budget
): ObservatoryUnauthenticated {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>(['message']);
        if (!budget.answer && keys.some((key) => !known.has(key)))
            response.invalid();
        const field0 = response.required(
            record,
            'message',
            budget,
            decodeObservatoryUnauthenticatedField0
        );
        return response.freezeRecord({
            ['message']: field0,
        });
    });
}
