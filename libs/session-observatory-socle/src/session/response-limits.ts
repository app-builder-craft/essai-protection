import { InjectionToken } from '@angular/core';
import {
    HttpErrorResponse,
    HttpEventType,
    HttpResponse,
    type HttpRequest,
    type HttpHandlerFn,
} from '@angular/common/http';
import { map, catchError, throwError } from 'rxjs';

export const RESPONSE_BYTES_LIMIT = 67108864;
export function responseLimit(value: number = RESPONSE_BYTES_LIMIT): number {
    if (!Number.isSafeInteger(value) || value <= 0)
        throw new Error('RESPONSE_LIMIT_CONFIG');
    return value;
}
export function checkResponseBytes(length: number, limit: number): void {
    if (length > limit) throw new Error('RESPONSE_TOO_LARGE');
}
export function parseResponseBytes(
    bytes: Uint8Array,
    limit: number,
    stripXssi = false
): unknown {
    checkResponseBytes(bytes.byteLength, limit);
    if (!bytes.byteLength) return null;
    let text: string;
    try {
        text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch {
        throw new SyntaxError('RESPONSE_INVALID_UTF8');
    }
    if (stripXssi) text = text.replace(/^\)\]\}',?\n/, '');
    if (!text) return null;
    let quoted = false,
        escaped = false,
        depth = 0;
    for (const ch of text) {
        if (quoted) {
            if (escaped) escaped = false;
            else if (ch === '\\') escaped = true;
            else if (ch === '"') quoted = false;
        } else if (ch === '"') quoted = true;
        else if (ch === '{' || ch === '[') {
            if (++depth > 500) throw new Error('RESPONSE_TOO_DEEP');
        } else if (ch === '}' || ch === ']') depth--;
    }
    return JSON.parse(text) as unknown;
}

export const RESPONSE_LIMIT = new InjectionToken<number>('responseBytesLimit', {
    factory: () => RESPONSE_BYTES_LIMIT,
});
export function limitedRequest(
    request: HttpRequest<unknown>,
    next: HttpHandlerFn,
    limit: number
) {
    if (request.responseType !== 'json') return next(request);
    // Ces variables appartiennent à cette requête. Le statut des en-têtes est
    // déjà connu si la progression interrompt un corps d'erreur (dont un 401).
    let headerStatus = 0;
    return next(
        request.clone({ responseType: 'arraybuffer', reportProgress: true })
    ).pipe(
        map((event) => {
            if (event.type === HttpEventType.ResponseHeader)
                headerStatus = event.status;
            if (event.type === HttpEventType.DownloadProgress) {
                try {
                    checkResponseBytes(event.loaded, limit);
                } catch (error) {
                    if (headerStatus >= 400)
                        throw new HttpErrorResponse({
                            status: headerStatus,
                            error,
                        });
                    throw error;
                }
            }
            if (event instanceof HttpResponse && event.body !== null) {
                if (!(event.body instanceof ArrayBuffer))
                    throw new Error('RESPONSE_BODY_TYPE');
                return event.clone({
                    body: parseResponseBytes(
                        new Uint8Array(event.body),
                        limit,
                        true
                    ),
                });
            }
            return event;
        }),
        catchError((error: unknown) => {
            if (
                !(error instanceof HttpErrorResponse) ||
                !(error.error instanceof ArrayBuffer)
            ) {
                return throwError(() => error);
            }
            let body: unknown;
            try {
                body = parseResponseBytes(
                    new Uint8Array(error.error),
                    limit,
                    true
                );
            } catch (parseError) {
                body = parseError;
            }
            return throwError(
                () =>
                    new HttpErrorResponse({
                        error: body,
                        headers: error.headers,
                        status: error.status,
                        statusText: error.statusText,
                        url: error.url ?? undefined,
                    })
            );
        })
    );
}
