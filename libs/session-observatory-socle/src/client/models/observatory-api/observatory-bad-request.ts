import * as response from './_runtime';
export interface ObservatoryBadRequest {
    readonly error: boolean;
    readonly message: string;
    readonly statusCode: number;
}
export function decodeObservatoryBadRequestField0(
    value: unknown,
    budget: response.Budget
): boolean {
    const decoded = response.decodeBoolean(value, budget);

    return decoded;
}
export function decodeObservatoryBadRequestField1(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeObservatoryBadRequestField2(
    value: unknown,
    budget: response.Budget
): number {
    const decoded = response.decodeInteger(value, budget);

    return decoded;
}
export function decodeModelObservatoryBadRequest(
    value: unknown,
    budget: response.Budget
): ObservatoryBadRequest {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>(['error', 'message', 'statusCode']);
        if (!budget.answer && keys.some((key) => !known.has(key)))
            response.invalid();
        const field0 = response.required(
            record,
            'error',
            budget,
            decodeObservatoryBadRequestField0
        );
        const field1 = response.required(
            record,
            'message',
            budget,
            decodeObservatoryBadRequestField1
        );
        const field2 = response.required(
            record,
            'statusCode',
            budget,
            decodeObservatoryBadRequestField2
        );
        return response.freezeRecord({
            ['error']: field0,
            ['message']: field1,
            ['statusCode']: field2,
        });
    });
}
