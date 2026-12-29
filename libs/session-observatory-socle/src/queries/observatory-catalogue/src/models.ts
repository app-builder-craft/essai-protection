export interface ObservatoryItem {
    readonly id: string;
    readonly label: string | null;
}

export interface ObservatoryItemProjection {
    readonly id: string;
    readonly label: string | null;
}

export interface ObservatoryCatalogueInput {
    readonly page?: number;
}

export interface ObservatoryCataloguePage {
    readonly items: readonly ObservatoryItemProjection[];
    readonly currentPage: number;
    readonly lastPage: number;
    readonly pageSize: number;
    readonly totalItems: number;
}
