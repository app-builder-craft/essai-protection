import { bootstrapApplication } from '@angular/platform-browser';

import { App } from './app/app';
import { appConfig } from './app/app.config';

// Politique Trusted Types du service worker (politique de la coque) :
// `register` est un puits TrustedScriptURL. `socle-sw` est créée avant tout
// autre code, n'accepte que l'URL exacte du service worker et reste locale à ce
// module. Si Trusted Types existe et que la création échoue, l'erreur remonte :
// aucun repli. Sans Trusted Types dans le navigateur, il n'y a pas de puits :
// la chaîne littérale est enregistrée, et worker-src 'self' borne l'URL.
interface ServiceWorkerUrlPolicy {
    createScriptURL(input: string): unknown;
}
interface TrustedTypesFactory {
    createPolicy(
        name: string,
        rules: { createScriptURL(input: string): string }
    ): ServiceWorkerUrlPolicy;
}
const SERVICE_WORKER_URL = new URL('sw.js', document.baseURI).href;
const serviceWorkerPolicy = (
    globalThis as { trustedTypes?: TrustedTypesFactory }
).trustedTypes?.createPolicy('socle-sw', {
    createScriptURL: (input) => {
        if (input !== SERVICE_WORKER_URL)
            throw new TypeError('socle-sw: service worker URL refused');
        return input;
    },
});
const serviceWorkerScript = serviceWorkerPolicy
    ? serviceWorkerPolicy.createScriptURL(SERVICE_WORKER_URL)
    : SERVICE_WORKER_URL;

bootstrapApplication(App, appConfig)
    .then(() => {
        if ('serviceWorker' in navigator) {
            // Le navigateur accepte un TrustedScriptURL ; le type DOM de
            // TypeScript ne connaît que string | URL.
            void navigator.serviceWorker.register(
                serviceWorkerScript as string
            );
        }
    })
    .catch(() => {
        const message = document.createElement('p');
        message.setAttribute('role', 'alert');
        message.textContent = $localize`:Erreur de démarrage@@socle.boot.failed:L’application n’a pas pu démarrer.`;
        document.body.replaceChildren(message);
    });
