import * as response from './response-runtime';
export function decodeObservatorySessionResultField0(
    value: unknown,
    budget: response.Budget
): unknown {
    const decoded = response.decodeUnknown(value, budget);

    return decoded;
}
