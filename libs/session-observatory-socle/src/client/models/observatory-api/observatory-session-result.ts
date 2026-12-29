import {
    type ObservatorySubject,
    decodeModelObservatorySubject,
} from './observatory-subject';
import {
    type ObservatoryToken,
    decodeModelObservatoryToken,
} from './observatory-token';
import * as response from './_runtime';
export interface ObservatorySessionResult {
    readonly credential?: ObservatoryToken;
    readonly member?: ObservatorySubject;
    readonly challenge: boolean;
}
export function decodeObservatorySessionResultField0(
    value: unknown,
    budget: response.Budget
): ObservatoryToken {
    const decoded = decodeModelObservatoryToken(value, budget);

    return decoded;
}
export function decodeObservatorySessionResultField1(
    value: unknown,
    budget: response.Budget
): ObservatorySubject {
    const decoded = decodeModelObservatorySubject(value, budget);

    return decoded;
}
export function decodeObservatorySessionResultField2(
    value: unknown,
    budget: response.Budget
): boolean {
    const decoded = response.decodeBoolean(value, budget);

    return decoded;
}
export function decodeModelObservatorySessionResult(
    value: unknown,
    budget: response.Budget
): ObservatorySessionResult {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>(['credential', 'member', 'challenge']);
        if (!budget.answer && keys.some((key) => !known.has(key)))
            response.invalid();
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
        const field2 = response.required(
            record,
            'challenge',
            budget,
            decodeObservatorySessionResultField2
        );
        return response.freezeRecord({
            ...(field0 === undefined ? {} : { ['credential']: field0 }),
            ...(field1 === undefined ? {} : { ['member']: field1 }),
            ['challenge']: field2,
        });
    });
}
