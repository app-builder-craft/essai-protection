import * as response from './_runtime';
export interface ObservatoryPrivacy {
    readonly accepted_at: string | null;
}
export function decodeObservatoryPrivacyField0(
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
export function decodeModelObservatoryPrivacy(
    value: unknown,
    budget: response.Budget
): ObservatoryPrivacy {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>(['accepted_at']);
        if (!budget.answer && keys.some((key) => !known.has(key)))
            response.invalid();
        const field0 = response.required(
            record,
            'accepted_at',
            budget,
            decodeObservatoryPrivacyField0
        );
        return response.freezeRecord({
            ['accepted_at']: field0,
        });
    });
}
