import {
    type ObservatoryLeaf,
    decodeModelObservatoryLeaf,
} from './observatory-leaf';
import * as response from './_runtime';
export interface ObservatoryGroup {
    readonly caption: string;
    readonly href: string | null;
    readonly entries: readonly ObservatoryLeaf[];
    readonly statut: string;
}
export function decodeObservatoryGroupField0(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeObservatoryGroupField1(
    value: unknown,
    budget: response.Budget
): string | null {
    if (value === null) {
        response.take(budget);
        return null;
    }
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeObservatoryGroupField2(
    value: unknown,
    budget: response.Budget
): readonly ObservatoryLeaf[] {
    const decoded = response.decodeArray(value, budget, (item, next) =>
        decodeModelObservatoryLeaf(item, next)
    );

    return decoded;
}
export function decodeObservatoryGroupField3(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeModelObservatoryGroup(
    value: unknown,
    budget: response.Budget
): ObservatoryGroup {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>(['caption', 'href', 'entries', 'statut']);
        if (!budget.answer && keys.some((key) => !known.has(key)))
            response.invalid();
        const field0 = response.required(
            record,
            'caption',
            budget,
            decodeObservatoryGroupField0
        );
        const field1 = response.required(
            record,
            'href',
            budget,
            decodeObservatoryGroupField1
        );
        const field2 = response.required(
            record,
            'entries',
            budget,
            decodeObservatoryGroupField2
        );
        const field3 = response.required(
            record,
            'statut',
            budget,
            decodeObservatoryGroupField3
        );
        return response.freezeRecord({
            ['caption']: field0,
            ['href']: field1,
            ['entries']: field2,
            ['statut']: field3,
        });
    });
}
