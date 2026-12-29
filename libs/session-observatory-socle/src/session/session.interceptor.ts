import { inject } from '@angular/core';
import {
    HttpErrorResponse,
    type HttpInterceptorFn,
} from '@angular/common/http';
import { Router } from '@angular/router';
import { RESPONSE_LIMIT, limitedRequest } from './response-limits';
import { SKIP_AUTH } from './auth-context.token';
import { catchError, map, throwError } from 'rxjs';
import { ApplicationSession } from './session.store';
import { SessionFailure } from './session.projection';

export const applicationSessionInterceptor: HttpInterceptorFn = (
    request,
    next
) => {
    const session = inject(ApplicationSession);
    const router = inject(Router);
    const limit = inject(RESPONSE_LIMIT);
    if (request.context.get(SKIP_AUTH))
        return limitedRequest(
            request.clone({
                cache: 'no-store',
                redirect: 'error',
                credentials: 'omit',
                transferCache: false,
            }),
            next,
            limit
        );
    const protectedRequest = session.authorize(request);
    if (!protectedRequest) return limitedRequest(request, next, limit);
    // Une réponse est jugée contre la session qui a envoyé la requête, par son
    // IDENTITÉ (son jeton), jamais par l'époque, qui change aussi quand une
    // étape de la MÊME session est acquittée : un 401 arrivé après
    // l'acquittement efface la session ; celui d'une session précédente
    // (reconnexion) n'efface pas la nouvelle.
    const identity = session.identity();
    return limitedRequest(protectedRequest, next, limit).pipe(
        map((event) => {
            if (session.identity() !== identity)
                throw new SessionFailure('SESSION_CHANGED');
            return event;
        }),
        catchError((error: unknown) => {
            if (session.identity() !== identity)
                return throwError(() => new SessionFailure('SESSION_CHANGED'));
            if (
                error instanceof HttpErrorResponse &&
                error.status === 401 &&
                session.clear(session.epoch(), 'expired')
            )
                void router.navigateByUrl(session.nextPath(), {
                    replaceUrl: true,
                });
            return throwError(() => error);
        })
    );
};
