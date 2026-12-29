import { InjectionToken, inject } from '@angular/core';
import { SESSION_ENDPOINTS } from './session.types';
import { SessionFailure } from './session.projection';
export const OBSERVATORY_SERVICE_API_URL = new InjectionToken<string>(
    'observatory-service',
    {
        factory: () => {
            const endpoints = inject(SESSION_ENDPOINTS).filter(
                (endpoint) =>
                    endpoint.contract_id === 'observatory-api' &&
                    endpoint.service_id === 'observatory-service'
            );
            if (endpoints.length !== 1)
                throw new SessionFailure('SESSION_ENDPOINT');
            const raw = endpoints[0].base_url;
            if (
                typeof raw !== 'string' ||
                raw !== raw.trim() ||
                /\s|[%\\]/.test(raw) ||
                /(?:^|\/)\.\.?(?:\/|$)/.test(raw)
            )
                throw new SessionFailure('SESSION_ENDPOINT');
            let url: URL;
            try {
                url = new URL(raw);
            } catch {
                throw new SessionFailure('SESSION_ENDPOINT');
            }
            if (
                !['http:', 'https:'].includes(url.protocol) ||
                url.username ||
                url.password ||
                url.search ||
                url.hash
            )
                throw new SessionFailure('SESSION_ENDPOINT');
            return url.href.replace(/\/$/, '');
        },
    }
);
