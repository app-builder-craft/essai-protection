import {
    type ObservatoryGroup,
    decodeModelObservatoryGroup,
} from './observatory-group';
import {
    type ObservatoryPrivacy,
    decodeModelObservatoryPrivacy,
} from './observatory-privacy';
import * as response from './_runtime';
export interface ObservatorySubject {
    readonly name: string;
    readonly toString: string;
    readonly is_admin: boolean;
    readonly consent: ObservatoryPrivacy;
    readonly must_rotate: boolean;
    readonly sections: readonly ObservatoryGroup[];
    readonly paths: readonly string[];
    readonly grants: readonly string[];
    readonly note?: string | null;
}
export function decodeObservatorySubjectField0(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeObservatorySubjectField1(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
export function decodeObservatorySubjectField2(
    value: unknown,
    budget: response.Budget
): boolean {
    const decoded = response.decodeBoolean(value, budget);

    return decoded;
}
export function decodeObservatorySubjectField3(
    value: unknown,
    budget: response.Budget
): ObservatoryPrivacy {
    const decoded = decodeModelObservatoryPrivacy(value, budget);

    return decoded;
}
export function decodeObservatorySubjectField4(
    value: unknown,
    budget: response.Budget
): boolean {
    const decoded = response.decodeBoolean(value, budget);

    return decoded;
}
export function decodeObservatorySubjectField5(
    value: unknown,
    budget: response.Budget
): readonly ObservatoryGroup[] {
    const decoded = response.decodeArray(value, budget, (item, next) =>
        decodeModelObservatoryGroup(item, next)
    );

    return decoded;
}
export function decodeObservatorySubjectField6(
    value: unknown,
    budget: response.Budget
): readonly string[] {
    const decoded = response.decodeArray(value, budget, (item, next) =>
        response.decodeString(item, next)
    );

    return decoded;
}
export function decodeObservatorySubjectField7(
    value: unknown,
    budget: response.Budget
): readonly string[] {
    const decoded = response.decodeArray(value, budget, (item, next) =>
        response.decodeString(item, next)
    );

    return decoded;
}
export function decodeObservatorySubjectField8(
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
export function decodeModelObservatorySubject(
    value: unknown,
    budget: response.Budget
): ObservatorySubject {
    return response.container(budget, () => {
        const record = response.asRecord(value);
        const keys = response.ownKeys(record);
        const known = new Set<string>([
            'name',
            'toString',
            'is_admin',
            'consent',
            'must_rotate',
            'sections',
            'paths',
            'grants',
            'note',
        ]);
        if (!budget.answer && keys.some((key) => !known.has(key)))
            response.invalid();
        const field0 = response.required(
            record,
            'name',
            budget,
            decodeObservatorySubjectField0
        );
        const field1 = response.required(
            record,
            'toString',
            budget,
            decodeObservatorySubjectField1
        );
        const field2 = response.required(
            record,
            'is_admin',
            budget,
            decodeObservatorySubjectField2
        );
        const field3 = response.required(
            record,
            'consent',
            budget,
            decodeObservatorySubjectField3
        );
        const field4 = response.required(
            record,
            'must_rotate',
            budget,
            decodeObservatorySubjectField4
        );
        const field5 = response.required(
            record,
            'sections',
            budget,
            decodeObservatorySubjectField5
        );
        const field6 = response.required(
            record,
            'paths',
            budget,
            decodeObservatorySubjectField6
        );
        const field7 = response.required(
            record,
            'grants',
            budget,
            decodeObservatorySubjectField7
        );
        const field8 = response.optional(
            record,
            'note',
            budget,
            decodeObservatorySubjectField8
        );
        return response.freezeRecord({
            ['name']: field0,
            ['toString']: field1,
            ['is_admin']: field2,
            ['consent']: field3,
            ['must_rotate']: field4,
            ['sections']: field5,
            ['paths']: field6,
            ['grants']: field7,
            ...(field8 === undefined ? {} : { ['note']: field8 }),
        });
    });
}
