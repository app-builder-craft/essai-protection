import { DOCUMENT } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    inject,
    input,
    viewChild,
} from '@angular/core';
import {
    ApplicationFrame,
    FrameContent,
} from '@socle-coque/session-observatory';
import type { PageFailure } from './page-failure';

// Filet : cadre absent ou en erreur. La personne peut réessayer, ou fermer sa
// session.
@Component({
    selector: 'app-frame-failure',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [FrameContent],
    template: `<main #content appFrameContent>
        <p role="status">{{ frame.notice() }}</p>
        <div class="page-failure" role="alert">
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
        </div>
        @if (frame.connected()) {
            <div class="page-failure">
                <button
                    type="button"
                    [attr.aria-disabled]="frame.signingOut()"
                    (click)="leave()"
                    i18n="Bouton de déconnexion@@app.logout"
                >
                    Se déconnecter
                </button>
            </div>
        }
    </main>`,
})
export class FrameFailure {
    readonly failure = input.required<PageFailure>();
    protected readonly frame = inject(ApplicationFrame);
    private readonly content =
        viewChild.required<ElementRef<HTMLElement>>('content');
    private readonly document = inject(DOCUMENT);
    protected reload(): void {
        const url = this.failure().url();
        if (url === null) this.document.location.reload();
        else this.failure().reload(url);
    }
    protected async leave(): Promise<void> {
        await this.frame.signOut();
        this.content().nativeElement.focus();
    }
}
