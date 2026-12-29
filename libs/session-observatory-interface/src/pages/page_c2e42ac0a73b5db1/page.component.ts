import {
    ChangeDetectionStrategy,
    Component,
    signal,
    inject,
} from '@angular/core';
import { page_c2e42ac0a73b5db1 } from '@socle/session-observatory';

const USERS = {
    un: { identity: 'demo-un', passphrase: 'fixture-passphrase' },
    deux: { identity: 'demo-deux', passphrase: 'fixture-passphrase' },
    etape: { identity: 'demo-etape', passphrase: 'fixture-passphrase' },
} as const;

@Component({
    selector: 'app-page-a73b5db1',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [...page_c2e42ac0a73b5db1.PAGE_COMPOSITION_PROVIDERS],
    templateUrl: './page.component.html',
})
export class PageComponent {
    private readonly page = inject(page_c2e42ac0a73b5db1.PageComposition);
    protected readonly failure = signal<string | null>(null);
    protected readonly userIds = ['un', 'deux', 'etape'] as const;
    protected login(user: keyof typeof USERS): void {
        this.send(USERS[user]);
    }
    protected send(input: Parameters<typeof this.page.enter.submit>[0]): void {
        this.failure.set(null);
        this.page.enter.submit(input).subscribe({
            error: () =>
                this.failure.set(
                    $localize`:Alerte de connexion@@reference.enter.failure:Connexion refusée.`
                ),
        });
    }
}
