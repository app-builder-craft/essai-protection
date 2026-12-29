import {
    type ObservatoryFieldErrors,
    decodeModelObservatoryFieldErrors,
} from './observatory-field-errors';
import * as response from './_runtime';
export interface ObservatoryValidationError {
    readonly message: string;
    readonly errors: ObservatoryFieldErrors;
}
export function decodeObservatoryValidationErrorField0(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeObservatoryValidationErrorField1(
    value: unknown,
    budget: response.Budget
): ObservatoryFieldErrors {
    const decoded = decodeModelObservatoryFieldErrors(value, budget);

    return decoded;
}
export function decodeModelObservatoryValidationError(
    value: unknown,
    budget: response.Budget
): ObservatoryValidationError {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>(['message', 'errors']);
        if (!budget.answer && keys.some((key) => !known.has(key)))
            response.invalid();
        const field0 = response.required(
            record,
            'message',
            budget,
            decodeObservatoryValidationErrorField0
        );
        const field1 = response.required(
            record,
            'errors',
            budget,
            decodeObservatoryValidationErrorField1
        );
        return response.freezeRecord({
            ['message']: field0,
            ['errors']: field1,
        });
    });
}
