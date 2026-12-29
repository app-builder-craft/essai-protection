import * as response from './response-runtime';
export function decodeObservatoryCommandResultField2(
    value: unknown,
    budget: response.Budget
): null {
    const decoded = response.decodeNull(value, budget);

    return decoded;
}
