import { Component, inject } from '@angular/core';
import { page_145498414439dc94 } from '@socle/session-observatory';

@Component({
    selector: 'app-witness-page',
    templateUrl: './page.component.html',
    providers: [...page_145498414439dc94.PAGE_COMPOSITION_PROVIDERS],
})
export class PageComponent {
    protected readonly feed = inject(page_145498414439dc94.PageComposition)
        .catalogue;
    protected choose(): void {
        this.feed.load({ page: 2 }).subscribe();
    }
}
