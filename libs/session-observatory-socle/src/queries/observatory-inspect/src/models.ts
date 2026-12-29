export type JsonValue =
    | null
    | boolean
    | number
    | string
    | readonly JsonValue[]
    | { readonly [key: string]: JsonValue };

export interface ObservatoryInstrumentSheet {
    readonly id: string;
    readonly label: string;
    readonly aperture: number;
    readonly mode: string;
    readonly calibrated_on: string | null;
    readonly commissioned_at: string;
    readonly active: boolean;
    readonly settings?: JsonValue | undefined;
    readonly legacy: null | null;
}

export interface ObservatoryInspectProjection {
    readonly idRead: string;
    readonly labelRead: string;
    readonly apertureRead: number;
    readonly modeRead: string;
    readonly calibratedOnRead: string | null;
    readonly commissionedAtRead: string;
    readonly activeRead: boolean;
    readonly settingsRead?: JsonValue | undefined;
    readonly legacyRead: null | null;
}

export interface ObservatoryInspectInput {
    readonly instrumentId: string;
}
