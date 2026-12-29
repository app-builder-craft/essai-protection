import * as response from './response-runtime';
export function decodeObservatoryCommandResultField0(
    value: unknown,
    budget: response.Budget
): boolean {
    const decoded = response.decodeBoolean(value, budget);

    return decoded;
}
