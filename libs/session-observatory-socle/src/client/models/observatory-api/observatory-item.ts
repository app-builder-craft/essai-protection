import { InvalidPayloadError } from '../../../session';
export interface ReadWire {
    readonly id: string;
    readonly label: string | null;
}
export interface Projection {
    readonly id: string;
    readonly label: string | null;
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
function decodeField0(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): string {
    const path = `${basePath}.id`;
    const value = record['id'];
    if (value === undefined) invalid(path, 'string');
    if (value === null) invalid(path, 'string');
    if (!(typeof value === 'string')) invalid(path, 'string');

    return value;
}
function decodeField1(
    record: Readonly<Record<string, unknown>>,
    basePath: string
): string | null {
    const path = `${basePath}.label`;
    const value = record['label'];
    if (value === undefined) invalid(path, 'string');
    if (value === null) return null;
    if (!(typeof value === 'string')) invalid(path, 'string');

    return value;
}
export function decodeWireRecord(value: unknown, path: string): ReadWire {
    const record = asRecord(value, path);
    return {
        id: decodeField0(record, path),
        label: decodeField1(record, path),
    };
}
export function mapReadModel(wire: ReadWire): Projection {
    return Object.freeze({
        id: wire['id'],
        label: wire['label'],
    });
}
