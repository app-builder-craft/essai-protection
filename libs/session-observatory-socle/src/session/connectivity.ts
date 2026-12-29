import { DOCUMENT } from '@angular/common';
import {
    DestroyRef,
    Service,
    inject,
    signal,
    type Signal,
} from '@angular/core';

@Service({ autoProvided: true })
export class ApplicationConnectivity {
    private readonly state = signal(true);
    readonly online: Signal<boolean> = this.state.asReadonly();

    constructor() {
        const view = inject(DOCUMENT).defaultView;
        if (!view) return;
        this.state.set(view.navigator.onLine !== false);
        const online = (): void => this.state.set(true);
        const offline = (): void => this.state.set(false);
        view.addEventListener('online', online);
        view.addEventListener('offline', offline);
        inject(DestroyRef).onDestroy(() => {
            view.removeEventListener('online', online);
            view.removeEventListener('offline', offline);
        });
    }
}
