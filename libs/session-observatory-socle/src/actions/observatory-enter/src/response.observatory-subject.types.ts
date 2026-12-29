import type { ObservatoryGroup, ObservatoryPrivacy } from './models';
export interface ObservatorySubject {
    readonly name: string;
    readonly toString: string;
    readonly is_admin: boolean;
    readonly consent: ObservatoryPrivacy;
    readonly must_rotate: boolean;
    readonly sections: readonly ObservatoryGroup[];
    readonly paths: readonly string[];
    readonly grants: readonly string[];
    readonly note?: string | null;
}
