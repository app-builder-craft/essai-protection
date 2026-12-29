import * as response from './_runtime';
export interface ObservatoryToken {
    readonly value: string;
}
export function decodeObservatoryTokenField0(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeModelObservatoryToken(
    value: unknown,
    budget: response.Budget
): ObservatoryToken {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>(['value']);
        if (!budget.answer && keys.some((key) => !known.has(key)))
            response.invalid();
        const field0 = response.required(
            record,
            'value',
            budget,
            decodeObservatoryTokenField0
        );
        return response.freezeRecord({
            ['value']: field0,
        });
    });
}
