import { decodeModelObservatoryCommandResult } from './response.observatory-command-result.decoder';
import type {
    ActionRequestDiagnostic,
    ObservatoryCommandResult,
    ObservatoryRotateProjection,
} from './models';
import * as response from './response-runtime';
export { ActionRequestFailure, diagnostic } from './response-runtime';
const INPUT_BINDINGS: readonly {
    readonly wire: string;
    readonly input: string;
}[] = [
    { wire: 'current_secret', input: 'current_secret' },
    { wire: 'next_secret', input: 'next_secret' },
    { wire: 'confirmation', input: 'confirmation' },
];

function decodeSuccessBody(
    payload: unknown,
    budget: response.Budget
): ObservatoryCommandResult {
    return decodeModelObservatoryCommandResult(payload, budget);
}

export function decodeObservatoryRotateResponse(
    payload: unknown
): ObservatoryRotateProjection {
    try {
        const wire = decodeSuccessBody(payload, response.newBudget(true));
        return response.freezeRecord({
            ['error']: wire['error'],
            ['message']: wire['message'],
            ['data']: wire['data'],
        });
    } catch (error) {
        if (error instanceof response.ActionRequestFailure) throw error;
        throw new response.ActionRequestFailure(
            response.diagnostic('invalid-response', 0)
        );
    }
}
export function decodeObservatoryRotateFailure(
    status: number,
    payload: unknown
): ActionRequestDiagnostic {
    if (!Number.isInteger(status) || status < 0 || status > 599)
        return response.diagnostic('invalid-response', 0);
    switch (status) {
        case 400: {
            try {
                if (response.at(payload, '/statusCode') !== status)
                    response.invalid();
                if (response.at(payload, '/error') !== true) response.invalid();
                const message = response.at(payload, '/message');
                if (
                    message !== undefined &&
                    message !== null &&
                    typeof message !== 'string'
                )
                    response.invalid();
                const fields: Record<string, readonly string[]> =
                    Object.create(null);
                return response.diagnostic(
                    Object.keys(fields).length ? 'fields' : 'request',
                    status,
                    typeof message === 'string' ? message : undefined,
                    fields
                );
            } catch {
                return response.diagnostic('invalid-response', status);
            }
        }
        case 401: {
            try {
                const message = response.at(payload, '/message');
                if (
                    message !== undefined &&
                    message !== null &&
                    typeof message !== 'string'
                )
                    response.invalid();
                const fields: Record<string, readonly string[]> =
                    Object.create(null);
                return response.diagnostic(
                    Object.keys(fields).length ? 'fields' : 'unauthenticated',
                    status,
                    typeof message === 'string' ? message : undefined,
                    fields
                );
            } catch {
                return response.diagnostic('invalid-response', status);
            }
        }
        case 422: {
            try {
                const message = response.at(payload, '/message');
                if (
                    message !== undefined &&
                    message !== null &&
                    typeof message !== 'string'
                )
                    response.invalid();
                const fields: Record<string, readonly string[]> =
                    Object.create(null);
                const rawMap = response.at(payload, '/errors');
                const fieldMap =
                    rawMap === undefined || rawMap === null
                        ? Object.freeze(Object.create(null))
                        : response.asRecord(rawMap);
                for (const binding of INPUT_BINDINGS) {
                    const raw = response.readOwn(fieldMap, binding.wire);
                    if (raw === undefined) continue;
                    if (!Array.isArray(raw)) response.invalid();
                    Object.defineProperty(fields, binding.input, {
                        value: Object.freeze(
                            raw.map((entry: unknown) => {
                                if (typeof entry !== 'string')
                                    response.invalid();
                                return response.text(entry);
                            })
                        ),
                        enumerable: true,
                    });
                }
                return response.diagnostic(
                    Object.keys(fields).length ? 'fields' : 'request',
                    status,
                    typeof message === 'string' ? message : undefined,
                    fields
                );
            } catch {
                return response.diagnostic('invalid-response', status);
            }
        }
        default:
            return response.diagnostic(
                status === 401
                    ? 'unauthenticated'
                    : status === 403
                      ? 'forbidden'
                      : status === 0
                        ? 'transport'
                        : 'request',
                status
            );
    }
}
