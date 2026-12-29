import { provideColorScheme } from '@socle-coque/session-observatory';
import {
    provideBrowserGlobalErrorListeners,
    type ApplicationConfig,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import {
    SESSION_STORAGE_KEY,
    provideSocle,
} from '@socle-coque/session-observatory';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
    providers: [
        provideColorScheme(),
        provideBrowserGlobalErrorListeners(),
        provideSocle(),
        {
            provide: SESSION_STORAGE_KEY,
            useValue: 'ns-session-v1:session-observatory',
        },
        provideRouter(appRoutes),
    ],
};
