import type { ObservatorySessionResult } from './models';
import * as response from './response-runtime';
import { decodeObservatorySessionResultField0 } from './response.observatory-session-result.field0';
import { decodeObservatorySessionResultField1 } from './response.observatory-session-result.field1';
import { decodeObservatorySessionResultField2 } from './response.observatory-session-result.field2';

export function decodeModelObservatorySessionResult(
    value: unknown,
    budget: response.Budget
): ObservatorySessionResult {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const field0 = response.optional(
            record,
            'credential',
            budget,
            decodeObservatorySessionResultField0
        );
        const field1 = response.optional(
            record,
            'member',
            budget,
            decodeObservatorySessionResultField1
        );
        const field2 = response.optional(
            record,
            'challenge',
            budget,
            decodeObservatorySessionResultField2
        );
        return response.freezeRecord({
            ...(field0 === undefined ? {} : { ['credential']: field0 }),
            ...(field1 === undefined ? {} : { ['member']: field1 }),
            ...(field2 === undefined ? {} : { ['challenge']: field2 }),
        });
    });
}
