import type { ObservatoryLeaf } from './models';
export interface ObservatoryGroup {
    readonly caption: string;
    readonly href: string | null;
    readonly entries: readonly ObservatoryLeaf[];
    readonly statut: string;
}
