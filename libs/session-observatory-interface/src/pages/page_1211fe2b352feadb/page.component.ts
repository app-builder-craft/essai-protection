import {
    ChangeDetectionStrategy,
    Component,
    signal,
    inject,
} from '@angular/core';
import { page_1211fe2b352feadb } from '@socle/session-observatory';

@Component({
    selector: 'app-page-352feadb',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [...page_1211fe2b352feadb.PAGE_COMPOSITION_PROVIDERS],
    templateUrl: './page.component.html',
})
export class PageComponent {
    private readonly page = inject(page_1211fe2b352feadb.PageComposition);
    protected readonly failure = signal<string | null>(null);
    protected validate(): void {
        this.failure.set(null);
        this.page.agree.submit({}).subscribe({
            error: () =>
                this.failure.set(
                    $localize`:Alerte de validation@@reference.stage.failure:Étape refusée.`
                ),
        });
    }
}
