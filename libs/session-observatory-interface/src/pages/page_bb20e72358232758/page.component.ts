import { Component, inject, signal } from '@angular/core';
import { page_bb20e72358232758 } from '@socle/session-observatory';
import {
    ObservatoryChangeFacade,
    ObservatoryChangeSource,
} from '@socle-client/session-observatory/changes/observatory-change';
@Component({
    selector: 'app-witness-page',
    templateUrl: './page.component.html',
    providers: [
        ...page_bb20e72358232758.PAGE_COMPOSITION_PROVIDERS,
        ObservatoryChangeFacade,
        ObservatoryChangeSource,
    ],
})
export class PageComponent {
    protected readonly feed = inject(page_bb20e72358232758.PageComposition)
        .record;
    protected readonly change = inject(ObservatoryChangeFacade);
    protected readonly result = signal('');
    protected submit(): void {
        this.change.submit({}).subscribe({
            next: () => this.result.set('success'),
            error: () =>
                this.result.set(
                    this.change.error()?.kind === 'transport'
                        ? 'coupure'
                        : 'error'
                ),
        });
    }
    protected date(value: string): string {
        return new Intl.DateTimeFormat('fr', {
            dateStyle: 'long',
            timeZone: 'UTC',
        }).format(new Date(value));
    }
}
