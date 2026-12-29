export type { ObservatoryBadRequest } from './response.observatory-bad-request.types';

export type { ObservatoryCommandResult } from './response.observatory-command-result.types';

export type { ObservatoryFieldErrors } from './response.observatory-field-errors.types';

export type { ObservatoryUnauthenticated } from './response.observatory-unauthenticated.types';

export type { ObservatoryValidationError } from './response.observatory-validation-error.types';

export type ObservatoryAgreeInput = Readonly<Record<string, never>>;

export interface ObservatoryAgreeProjection {
    readonly error: boolean;
    readonly message: string;
    readonly data: null;
}

export interface ActionRequestDiagnostic {
    readonly kind:
        | 'request'
        | 'fields'
        | 'unauthenticated'
        | 'forbidden'
        | 'transport'
        | 'invalid-response'
        | 'invalid-input';
    readonly status: number;
    readonly message: string;
    readonly fields: Readonly<Record<string, readonly string[]>>;
}
