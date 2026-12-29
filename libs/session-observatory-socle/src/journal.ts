import { isDevMode } from '@angular/core';
declare const ngDevMode: unknown;
export function debug(message: string): void {
    if (
        (typeof ngDevMode === 'undefined' || ngDevMode !== false) &&
        isDevMode()
    )
        console.debug(message);
}
export function info(message: string): void {
    if (
        (typeof ngDevMode === 'undefined' || ngDevMode !== false) &&
        isDevMode()
    )
        console.info(message);
}
export function warn(message: string): void {
    if (
        (typeof ngDevMode === 'undefined' || ngDevMode !== false) &&
        isDevMode()
    )
        console.warn(message);
}
