import * as response from './_runtime';
export interface ObservatoryCommandResult {
    readonly error: boolean;
    readonly message: string;
    readonly data: null;
}
export function decodeObservatoryCommandResultField0(
    value: unknown,
    budget: response.Budget
): boolean {
    const decoded = response.decodeBoolean(value, budget);

    return decoded;
}
export function decodeObservatoryCommandResultField1(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeObservatoryCommandResultField2(
    value: unknown,
    budget: response.Budget
): null {
    const decoded = response.decodeNull(value, budget);

    return decoded;
}
export function decodeModelObservatoryCommandResult(
    value: unknown,
    budget: response.Budget
): ObservatoryCommandResult {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>(['error', 'message', 'data']);
        if (!budget.answer && keys.some((key) => !known.has(key)))
            response.invalid();
        const field0 = response.required(
            record,
            'error',
            budget,
            decodeObservatoryCommandResultField0
        );
        const field1 = response.required(
            record,
            'message',
            budget,
            decodeObservatoryCommandResultField1
        );
        const field2 = response.required(
            record,
            'data',
            budget,
            decodeObservatoryCommandResultField2
        );
        return response.freezeRecord({
            ['error']: field0,
            ['message']: field1,
            ['data']: field2,
        });
    });
}
