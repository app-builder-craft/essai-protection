export { ApplicationSession } from './session/session.store';
export { ApplicationFrame, FrameContent } from './cadre/frame';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import type { EnvironmentProviders, Provider } from '@angular/core';

import { RELAY_ENDPOINTS } from './session/relay-endpoints';
import { applicationSessionInterceptor } from './session/session.interceptor';
import { RESPONSE_LIMIT, responseLimit } from './session/response-limits';
import { ApplicationSession } from './session/session.store';
import { APPLICATION_SESSION } from './session/session.types';

export { applicationSessionGuard } from './session/session.guard';
export { SESSION_CONFIGURATION } from './session/session.store';
export { SESSION_STORAGE_KEY } from './session/session.types';

export function provideSocle(
    options: { responseBytesLimit?: number } = {}
): (Provider | EnvironmentProviders)[] {
    return [
        {
            provide: RESPONSE_LIMIT,
            useValue: responseLimit(options.responseBytesLimit),
        },
        provideHttpClient(withInterceptors([applicationSessionInterceptor])),
        { provide: APPLICATION_SESSION, useExisting: ApplicationSession },
        RELAY_ENDPOINTS,
    ];
}
export { provideColorScheme } from './theme/color-scheme';
