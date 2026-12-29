import type { ObservatoryCommandResult } from './models';
import * as response from './response-runtime';
import { decodeObservatoryCommandResultField0 } from './response.observatory-command-result.field0';
import { decodeObservatoryCommandResultField1 } from './response.observatory-command-result.field1';
import { decodeObservatoryCommandResultField2 } from './response.observatory-command-result.field2';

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
