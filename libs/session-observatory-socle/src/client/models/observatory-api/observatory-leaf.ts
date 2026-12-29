import * as response from './_runtime';
export interface ObservatoryLeaf {
    readonly caption: string;
    readonly href: string;
    readonly active: boolean;
}
export function decodeObservatoryLeafField0(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeObservatoryLeafField1(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeObservatoryLeafField2(
    value: unknown,
    budget: response.Budget
): boolean {
    const decoded = response.decodeBoolean(value, budget);

    return decoded;
}
export function decodeModelObservatoryLeaf(
    value: unknown,
    budget: response.Budget
): ObservatoryLeaf {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>(['caption', 'href', 'active']);
        if (!budget.answer && keys.some((key) => !known.has(key)))
            response.invalid();
        const field0 = response.required(
            record,
            'caption',
            budget,
            decodeObservatoryLeafField0
        );
        const field1 = response.required(
            record,
            'href',
            budget,
            decodeObservatoryLeafField1
        );
        const field2 = response.required(
            record,
            'active',
            budget,
            decodeObservatoryLeafField2
        );
        return response.freezeRecord({
            ['caption']: field0,
            ['href']: field1,
            ['active']: field2,
        });
    });
}
