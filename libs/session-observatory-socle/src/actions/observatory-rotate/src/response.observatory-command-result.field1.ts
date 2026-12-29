import * as response from './response-runtime';
export function decodeObservatoryCommandResultField1(
    value: unknown,
    budget: response.Budget
): string {
    const decoded = response.decodeString(value, budget);

    return decoded;
}
