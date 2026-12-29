import { InvalidPayloadError } from '../../../session';
export type JsonValue =
    | null
    | boolean
    | number
    | string
    | readonly JsonValue[]
    | { readonly [key: string]: JsonValue };
export interface ReadWire {
    readonly id: string;
    readonly label: string;
    readonly aperture: number;
    readonly mode: string;
    readonly calibrated_on: string | null;
    readonly commissioned_at: string;
    readonly active: boolean;
    readonly settings?: JsonValue | undefined;
    readonly legacy: null | null;
    readonly revision: number;
}
export interface Projection {
    readonly id: string;
    readonly label: string;
    readonly aperture: number;
    readonly mode: string;
    readonly calibratedOn: string | null;
    readonly commissionedAt: string;
    readonly active: boolean;
    readonly settings?: JsonValue | undefined;
    readonly legacy: null | null;
    readonly revision: number;
}
export function invalid(path: string, expected: string): never {
    throw new InvalidPayloadError(path, expected);
}
export function asRecord(
    value: unknown,
    path: string
): Readonly<Record<string, unknown>> {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        invalid(path, 'object');
    }
    return value as Readonly<Record<string, unknown>>;
}
function calendarDay(year: number, month: number, day: number): boolean {
    const last = new Date(0);
    last.setUTCFullYear(year, month, 0);
    return month >= 1 && month <= 12 && day >= 1 && day <= last.getUTCDate();
}
function isCalendarDate(text: string): boolean {
    const parts = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/.exec(text);
    return (
        parts !== null &&
        calendarDay(Number(parts[1]), Number(parts[2]), Number(parts[3]))
    );
}
function isDateTime(text: string): boolean {
    const parts =
        /^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:\.[0-9]{1,9})?(?:Z|[+-]([0-9]{2}):([0-9]{2}))$/.exec(
            text
        );
    return (
        parts !== null &&
        calendarDay(Number(parts[1]), Number(parts[2]), Number(parts[3])) &&
        Number(parts[4]) <= 23 &&
        Number(parts[5]) <= 59 &&
        Number(parts[6]) <= 59 &&
        Number(parts[7] ?? 0) <= 23 &&
        Number(parts[8] ?? 0) <= 59
    );
}
function decodeJson(value: unknown, path: string, depth = 0): JsonValue {
    if (depth > 500) invalid(path, 'bounded json');
    if (value === null || typeof value === 'boolean') return value;
    if (typeof value === 'number') {
        if (!Number.isFinite(value)) invalid(path, 'json');
        return value;
    }
    if (typeof value === 'string') {
        return value;
    }
    if (Array.isArray(value)) {
        return Object.freeze(
            value.map((item: unknown, index: number) =>
                decodeJson(item, path + '[' + index + ']', depth + 1)
            )
        );
    }
    const record = asRecord(value, path);
    const keys = Object.keys(record);
    const copy: Record<string, JsonValue> = Object.create(null);
    for (const key of keys)
        Object.defineProperty(copy, key, {
            value: decodeJson(record[key], path + '.' + key, depth + 1),
            enumerable: true,
        });
    return Object.freeze(copy);
}
function decodeField0(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): string {
    const path = `${basePath}.id`;
    const value = record['id'];
    if (value === undefined) invalid(path, 'uuid');
    if (value === null) invalid(path, 'uuid');
    if (!(
        typeof value === 'string' &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
            value
        )
    ))
        invalid(path, 'uuid');

    return value;
}
function decodeField1(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): string {
    const path = `${basePath}.label`;
    const value = record['label'];
    if (value === undefined) invalid(path, 'string');
    if (value === null) invalid(path, 'string');
    if (!(typeof value === 'string')) invalid(path, 'string');
    if (value.length < 1) invalid(path, 'min length 1');
    if (value.length > 64) invalid(path, 'max length 64');
    return value;
}
function decodeField2(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): number {
    const path = `${basePath}.aperture`;
    const value = record['aperture'];
    if (value === undefined) invalid(path, 'number');
    if (value === null) invalid(path, 'number');
    if (!(typeof value === 'number' && Number.isFinite(value)))
        invalid(path, 'number');
    if (value < 0) invalid(path, 'minimum 0');
    if (value > 1000) invalid(path, 'maximum 1000');
    return value;
}
function decodeField3(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): string {
    const path = `${basePath}.mode`;
    const value = record['mode'];
    if (value === undefined) invalid(path, 'string');
    if (value === null) invalid(path, 'string');
    if (!(typeof value === 'string')) invalid(path, 'string');
    if (!['survey', 'tracking'].some((allowed) => Object.is(allowed, value)))
        invalid(path, 'declared value');
    return value;
}
function decodeField4(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): string | null {
    const path = `${basePath}.calibrated_on`;
    const value = record['calibrated_on'];
    if (value === undefined) invalid(path, 'date');
    if (value === null) return null;
    if (!(typeof value === 'string' && isCalendarDate(value)))
        invalid(path, 'date');

    return value;
}
function decodeField5(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): string {
    const path = `${basePath}.commissioned_at`;
    const value = record['commissioned_at'];
    if (value === undefined) invalid(path, 'datetime');
    if (value === null) invalid(path, 'datetime');
    if (!(typeof value === 'string' && isDateTime(value)))
        invalid(path, 'datetime');

    return value;
}
function decodeField6(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): boolean {
    const path = `${basePath}.active`;
    const value = record['active'];
    if (value === undefined) invalid(path, 'boolean');
    if (value === null) invalid(path, 'boolean');
    if (!(typeof value === 'boolean')) invalid(path, 'boolean');

    return value;
}
function decodeField7(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): JsonValue | undefined {
    const path = `${basePath}.settings`;
    const value = record['settings'];
    if (value === undefined) return undefined;
    if (value === null) invalid(path, 'json');
    return decodeJson(value, path);
}
function decodeField8(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): null | null {
    const path = `${basePath}.legacy`;
    const value = record['legacy'];
    if (value === undefined) invalid(path, 'null');
    if (value !== null) invalid(path, 'null');
    return null;
}
function decodeField9(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): number {
    const path = `${basePath}.revision`;
    const value = record['revision'];
    if (value === undefined) invalid(path, 'integer');
    if (value === null) invalid(path, 'integer');
    if (!(typeof value === 'number' && Number.isInteger(value)))
        invalid(path, 'integer');

    return value;
}
export function decodeWireRecord(value: unknown, path: string): ReadWire {
    const record = asRecord(value, path);
    return {
        id: decodeField0(record, path),
        label: decodeField1(record, path),
        aperture: decodeField2(record, path),
        mode: decodeField3(record, path),
        calibrated_on: decodeField4(record, path),
        commissioned_at: decodeField5(record, path),
        active: decodeField6(record, path),
        settings: decodeField7(record, path),
        legacy: decodeField8(record, path),
        revision: decodeField9(record, path),
    };
}
export function mapReadModel(wire: ReadWire): Projection {
    return Object.freeze({
        id: wire['id'],
        label: wire['label'],
        aperture: wire['aperture'],
        mode: wire['mode'],
        calibratedOn: wire['calibrated_on'],
        commissionedAt: wire['commissioned_at'],
        active: wire['active'],
        settings: wire['settings'],
        legacy: wire['legacy'],
        revision: wire['revision'],
    });
}
