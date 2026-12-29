import { DOCUMENT, Location } from '@angular/common';
import { inject, type Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationError, NavigationStart, Router } from '@angular/router';
import { filter, map } from 'rxjs';

export interface PageFailure {
    /** Page que la dernière navigation n'a pas pu charger, jusqu'à la suivante. */
    readonly url: Signal<string | null>;
    reload(url: string): void;
}

export function pageFailure(): PageFailure {
    const location = inject(Location);
    const document = inject(DOCUMENT);
    const url = toSignal(
        inject(Router).events.pipe(
            filter(
                (event) =>
                    event instanceof NavigationStart ||
                    event instanceof NavigationError
            ),
            map((event) =>
                event instanceof NavigationError ? event.url : null
            )
        ),
        { initialValue: null }
    );
    return {
        url,
        reload: (target) => {
            location.go(target);
            document.location.reload();
        },
    };
}
