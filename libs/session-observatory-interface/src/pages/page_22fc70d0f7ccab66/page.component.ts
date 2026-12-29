import {
    ChangeDetectionStrategy,
    Component,
    signal,
    inject,
} from '@angular/core';
import { page_22fc70d0f7ccab66 } from '@socle/session-observatory';

@Component({
    selector: 'app-page-f7ccab66',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [...page_22fc70d0f7ccab66.PAGE_COMPOSITION_PROVIDERS],
    templateUrl: './page.component.html',
})
export class PageComponent {
    private readonly page = inject(page_22fc70d0f7ccab66.PageComposition);
    protected readonly failure = signal<string | null>(null);
    protected validate(): void {
        this.failure.set(null);
        this.page.rotate
            .submit({
                current_secret: 'current-secret',
                next_secret: 'replacement-secret',
                confirmation: 'replacement-secret',
            })
            .subscribe({
                error: () =>
                    this.failure.set(
                        $localize`:Alerte de validation@@reference.stage.failure:Étape refusée.`
                    ),
            });
    }
}
