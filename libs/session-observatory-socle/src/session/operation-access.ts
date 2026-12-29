import { HttpContextToken } from '@angular/common/http';
import type { SessionEndpoint } from './session.types';
import { templateRequestMatches } from './session.projection';
export interface OperationAccess {
    readonly contract_id: string;
    readonly service_id: string;
    readonly operation_id: string;
    readonly method: string;
    readonly path: string;
    readonly security_scheme_id: string;
}
const declared = new WeakSet<OperationAccess>();
export function declareOperation(binding: OperationAccess): OperationAccess {
    const frozen = Object.freeze({ ...binding });
    declared.add(frozen);
    return frozen;
}
export const OPERATION_ACCESS = new HttpContextToken<
    OperationAccess | undefined
>(() => undefined);
export function operationMatches(
    binding: OperationAccess | undefined,
    url: string,
    method: string,
    endpoints: readonly SessionEndpoint[]
): boolean {
    if (!binding || !declared.has(binding)) return false;
    const bound = endpoints.filter(
        (endpoint) =>
            endpoint.contract_id === binding.contract_id &&
            endpoint.service_id === binding.service_id
    );
    return (
        bound.length === 1 &&
        templateRequestMatches(
            url,
            method,
            binding.method,
            binding.path,
            bound[0].base_url
        )
    );
}
