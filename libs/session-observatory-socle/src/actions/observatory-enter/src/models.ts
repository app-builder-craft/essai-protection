export type { ObservatoryBadRequest } from './response.observatory-bad-request.types';

export type { ObservatoryFieldErrors } from './response.observatory-field-errors.types';

export type { ObservatoryGroup } from './response.observatory-group.types';

export type { ObservatoryLeaf } from './response.observatory-leaf.types';

export type { ObservatoryPrivacy } from './response.observatory-privacy.types';

export type { ObservatorySessionResult } from './response.observatory-session-result.types';

export type { ObservatorySubject } from './response.observatory-subject.types';

export type { ObservatoryToken } from './response.observatory-token.types';

export type { ObservatoryUnauthenticated } from './response.observatory-unauthenticated.types';

export type { ObservatoryValidationError } from './response.observatory-validation-error.types';

export interface ObservatoryEnterInputRequestBody {
    readonly identity: string;
    readonly passphrase: string;
}

export interface ObservatoryEnterInput {
    readonly identity: string;
    readonly passphrase: string;
}

export interface ObservatoryEnterProjection {
    readonly credential?: unknown;
    readonly member?: unknown;
    readonly challenge?: unknown;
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
