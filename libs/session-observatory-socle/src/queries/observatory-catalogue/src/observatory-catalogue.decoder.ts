import { InvalidPayloadError, ServerResponseError } from '../../../session';

import type {
    ObservatoryCataloguePage,
    ObservatoryItem,
    ObservatoryItemProjection,
} from './models';

function invalid(path: string, expected: string): never {
    throw new InvalidPayloadError(path, expected);
}

function asRecord(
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

function decodeWireItem(value: unknown, index: number): ObservatoryItem {
    const path = '$.data.items' + `[${index}]`;
    const record = asRecord(value, path);
    return {
        id: decodeField0(record, path),
        label: decodeField1(record, path),
    };
}

function mapReadModel(wire: ObservatoryItem): ObservatoryItemProjection {
    return Object.freeze({
        id: wire['id'],
        label: wire['label'],
    });
}

export function decodeObservatoryCatalogueResponse(
    payload: unknown
): ObservatoryCataloguePage {
    const envelope = asRecord(payload, '$');
    const error = envelope['error'];
    const message = envelope['message'];
    if (typeof error !== 'boolean') invalid('$.error', 'boolean');
    if (typeof message !== 'string') invalid('$.message', 'string');
    if (error) throw new ServerResponseError(message);
    const result = envelope['data'];
    const page = asRecord(result, '$.data');
    const collection = page['items'];
    if (!Array.isArray(collection)) invalid('$.data.items', 'array');
    const pageField0 = page['current_page'];
    if (typeof pageField0 !== 'number' || !Number.isInteger(pageField0))
        invalid('$.data.current_page', 'integer');
    const pageField1 = page['last_page'];
    if (typeof pageField1 !== 'number' || !Number.isInteger(pageField1))
        invalid('$.data.last_page', 'integer');
    const pageField2 = page['per_page'];
    if (typeof pageField2 !== 'number' || !Number.isInteger(pageField2))
        invalid('$.data.per_page', 'integer');
    const pageField3 = page['total'];
    if (typeof pageField3 !== 'number' || !Number.isInteger(pageField3))
        invalid('$.data.total', 'integer');
    return Object.freeze({
        items: Object.freeze(
            collection.map((item, index) =>
                mapReadModel(decodeWireItem(item, index))
            )
        ),
        currentPage: pageField0,
        lastPage: pageField1,
        pageSize: pageField2,
        totalItems: pageField3,
    });
}
