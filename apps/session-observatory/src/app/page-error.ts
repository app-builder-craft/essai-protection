import { DOCUMENT } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    inject,
    input,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

// Page en erreur au rendu : le message prend sa place dans le cadre, jusqu'à la
// navigation suivante.
@Component({
    selector: 'app-page-error',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `<div class="page-failure" role="alert">
        <h1 i18n="Page non chargée@@socle.page.failed">
            La page n’a pas pu être chargée.
        </h1>
        <button
            type="button"
            (click)="reload()"
            i18n="Bouton de rechargement@@socle.page.retry"
        >
            Réessayer
        </button>
    </div>`,
})
export class PageError {
    readonly reset = input.required<() => void>();
    private readonly document = inject(DOCUMENT);
    constructor() {
        inject(Router)
            .events.pipe(
                filter((event) => event instanceof NavigationEnd),
                takeUntilDestroyed()
            )
            .subscribe(() => this.reset()());
    }
    protected reload(): void {
        this.document.location.reload();
    }
}
