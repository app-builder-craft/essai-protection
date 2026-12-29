import { type Provider } from '@angular/core';
import { SESSION_ENDPOINTS, type SessionEndpoint } from './session.types';

// Généré par la coque extérieure (X4-config) : chemins de même origine,
// relayés par le serveur. Aucune adresse de service n'est connue du
// navigateur.
export const RELAY_SERVICES = [
    {
        contract_id: 'observatory-api',
        service_id: 'observatory-service',
        path: '/api/observatory-service/',
    },
] as const;

export function relayEndpoints(): readonly SessionEndpoint[] {
    if (
        typeof location === 'undefined' ||
        !['http:', 'https:'].includes(location.protocol)
    )
        return Object.freeze([]);
    return Object.freeze(
        RELAY_SERVICES.map((service) =>
            Object.freeze({
                contract_id: service.contract_id,
                service_id: service.service_id,
                base_url: new URL(service.path, location.origin).href,
            })
        )
    );
}

export const RELAY_ENDPOINTS: Provider = {
    provide: SESSION_ENDPOINTS,
    useFactory: relayEndpoints,
};
