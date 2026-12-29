import type { ObservatoryFieldErrors } from './models';
export interface ObservatoryValidationError {
    readonly message: string;
    readonly errors: ObservatoryFieldErrors;
}
