import * as response from './response-runtime';
export function decodeObservatorySessionResultField2(
    value: unknown,
    budget: response.Budget
): unknown {
    const decoded = response.decodeUnknown(value, budget);

    return decoded;
}
