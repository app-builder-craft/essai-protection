import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { ApplicationSession } from './session.store';

export const applicationSessionGuard: CanActivateFn = (route) => {
    const session = inject(ApplicationSession);
    const router = inject(Router);
    const pageId: unknown = route.data['page_id'];
    const destination =
        typeof pageId === 'string'
            ? session.destination(pageId)
            : session.nextPath();
    return destination === null ? true : router.parseUrl(destination);
};
