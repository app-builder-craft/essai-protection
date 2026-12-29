import { DOCUMENT, Location } from '@angular/common';
import {
    afterNextRender,
    computed,
    DestroyRef,
    Directive,
    ElementRef,
    inject,
    Injector,
    linkedSignal,
    LOCALE_ID,
    Service,
    signal,
    type Signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationSkipped, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { holdsPage } from '../session/session.projection';
import { ApplicationSession } from '../session/session.store';
import type { SessionMenuItem } from '../session/session.types';
import {
    getSpacing,
    setSpacing,
    type Spacing,
    getPreference,
    setPreference,
    type Preference,
} from '../theme/color-scheme';

// Moteur du cadre : ce qui se passe autour des pages, sans rien dessiner. Il
// naît avec la coque, AU-DESSUS du cadre : l'expiration, la déconnexion et le
// focus marchent encore si le cadre ne se charge pas.
export interface FrameMenuItem {
    readonly id: string;
    readonly label: string;
    readonly path: string | null;
    // `page` : page affichée ; `true` : page qui la contient. À poser tel quel
    // dans `aria-current`.
    readonly current: 'page' | 'true' | undefined;
    // Groupe ouvert : à dire par `aria-expanded`. Au départ, celui de la page.
    readonly open: boolean;
    readonly children: readonly FrameMenuItem[];
}
export interface FrameLanguage {
    readonly code: string;
    readonly label: string;
    readonly href: string;
    readonly current: boolean;
}

const CONTENT_ID = 'app-main';
const MENU_ID = 'application-navigation';
const LANGUAGES = ['fr', 'en'].map((code) => {
    const label =
        new Intl.DisplayNames(code, { type: 'language' }).of(code) ?? code;
    return {
        code,
        label: label.charAt(0).toLocaleUpperCase(code) + label.slice(1),
    };
});

function currentPath(
    items: readonly SessionMenuItem[],
    page: string
): string | null {
    const paths = items.flatMap((item) => [
        item.path,
        currentPath(item.children, page),
    ]);
    return paths.reduce<string | null>(
        (best, path) =>
            path !== null &&
            (page === path || page.startsWith(path + '/')) &&
            path.length > (best ?? '').length
                ? path
                : best,
        null
    );
}
function menuItems(
    items: readonly SessionMenuItem[],
    url: string,
    chosen: Readonly<Record<string, boolean>>,
    held = currentPath(items, url.split(/[?#]/)[0])
): readonly FrameMenuItem[] {
    const page = url.split(/[?#]/)[0];
    return items.map((item) => ({
        id: item.id,
        label: item.label,
        path: item.path,
        current:
            item.path === null || item.path !== held
                ? undefined
                : held === page
                  ? 'page'
                  : 'true',
        open: chosen[item.id] ?? holdsPage(item, url),
        children: menuItems(item.children, url, chosen, held),
    }));
}
function findItem(
    items: readonly FrameMenuItem[],
    id: string
): FrameMenuItem | undefined {
    for (const item of items) {
        const found = item.id === id ? item : findItem(item.children, id);
        if (found) return found;
    }
    return undefined;
}

@Service({ autoProvided: true })
export class ApplicationFrame {
    private readonly session = inject(ApplicationSession);
    private readonly router = inject(Router);
    private readonly injector = inject(Injector);
    private readonly locale = inject(LOCALE_ID);
    private readonly url = toSignal(
        this.router.events.pipe(
            filter((event) => event instanceof NavigationEnd),
            map((event) => event.urlAfterRedirects)
        ),
        { initialValue: this.router.url }
    );
    private readonly document = inject(DOCUMENT);
    private readonly address = signal(this.document.location.href);
    // Le choix de la personne vaut jusqu'à la navigation suivante.
    private readonly chosen = linkedSignal<
        string,
        Readonly<Record<string, boolean>>
    >({ source: this.url, computation: () => ({}) });
    private readonly opened = signal(false);
    private contentElement: HTMLElement | null = null;
    private menuButtonElement: HTMLElement | null = null;

    readonly title = $localize`:Nom visible du produit@@app.title:Fixture observatory`;
    readonly connected: Signal<boolean> = this.session.connected;
    // Session expirée, déconnexion non confirmée : à dire, une fois.
    readonly notice = computed(
        () =>
            ({
                '': '',
                expired: $localize`:Retour à la connexion après une session expirée@@socle.session.expired:Votre session a expiré. Reconnectez-vous.`,
                unconfirmed: $localize`:Déconnexion que le service n’a pas confirmée@@socle.session.unconfirmed:Votre session est fermée ici, mais le service n’a pas confirmé la déconnexion.`,
            })[this.session.notice()]
    );
    readonly contentId = CONTENT_ID;
    // Menu du service, déjà filtré : aucune entrée ne s'y ajoute.
    readonly menu = computed(() =>
        menuItems(this.session.menu(), this.url(), this.chosen())
    );
    readonly menuId = MENU_ID;
    readonly menuOpen = computed(() => this.connected() && this.opened());
    readonly scheme = computed(() => getPreference());
    readonly spacing = computed(() => getSpacing());
    // Vide quand la langue ne se choisit plus (session ouverte).
    readonly languages = computed<readonly FrameLanguage[]>(() =>
        !this.connected() || this.session.stage() !== null
            ? LANGUAGES.map(({ code, label }) => ({
                  code,
                  label,
                  href: '/' + code + this.url(),
                  current: this.locale.toLowerCase() === code.toLowerCase(),
              }))
            : []
    );

    constructor() {
        // Une navigation vers la page affichée est ignorée par le routeur : elle
        // referme le menu comme les autres. Une autre page, ou une entrée du menu :
        // le contenu prend le focus. Un paramètre ou un fragment changé sur place ne
        // le prend jamais.
        let shown: string | null = null;
        this.router.events
            .pipe(
                filter(
                    (event) =>
                        event instanceof NavigationEnd ||
                        event instanceof NavigationSkipped
                ),
                takeUntilDestroyed()
            )
            .subscribe(() => {
                const page = this.router.url.split(/[?#]/)[0];
                const moved = page !== shown || this.opened();
                shown = page;
                this.opened.set(false);
                if (moved)
                    afterNextRender(() => this.contentElement?.focus(), {
                        injector: this.injector,
                    });
            });
        inject(Location).onUrlChange(() =>
            this.address.set(this.document.location.href)
        );
        const close = (event: KeyboardEvent) => {
            if (event.key !== 'Escape' || !this.menuOpen()) return;
            this.opened.set(false);
            this.menuButtonElement?.focus();
        };
        this.document.addEventListener('keydown', close);
        inject(DestroyRef).onDestroy(() =>
            this.document.removeEventListener('keydown', close)
        );
    }
    // Adresse d'un élément de la page affichée. Un fragment seul partirait de
    // `<base>`, donc de l'accueil, et rechargerait l'application.
    anchor(id: string): string {
        return new URL('#' + id, this.address()).href;
    }
    toggleMenu(): void {
        this.opened.set(!this.menuOpen());
    }
    toggleGroup(id: string): void {
        const group = findItem(this.menu(), id);
        if (group)
            this.chosen.update((chosen) => ({ ...chosen, [id]: !group.open }));
    }
    setScheme(value: Preference): void {
        setPreference(value);
    }
    setSpacing(value: Spacing): void {
        setSpacing(value);
    }
    // Le protocole ne déclare aucune déconnexion au service.
    readonly signingOut = signal(false).asReadonly();
    async signOut(): Promise<void> {
        this.session.clear();
        await this.router.navigateByUrl(this.session.nextPath(), {
            replaceUrl: true,
        });
    }
    // Le cadre arrive après la première navigation : la cible prend le focus dès
    // qu'elle existe.
    attachContent(element: HTMLElement): void {
        this.contentElement = element;
        element.focus();
    }
    attachMenuButton(element: HTMLElement): void {
        this.menuButtonElement = element;
    }
}

// À poser sur `<main>` : cible du lien d'évitement et du focus.
@Directive({
    selector: '[appFrameContent]',
    host: { '[id]': 'frame.contentId', tabindex: '-1' },
})
export class FrameContent {
    protected readonly frame = inject(ApplicationFrame);
    constructor() {
        const { nativeElement } = inject<ElementRef<HTMLElement>>(ElementRef);
        afterNextRender(() => this.frame.attachContent(nativeElement));
    }
}

// À poser sur le bouton du menu : il reprend le focus quand Échap ferme.
@Directive({
    selector: 'button[appFrameMenuButton]',
    host: {
        type: 'button',
        '[attr.aria-expanded]': 'frame.menuOpen()',
        '[attr.aria-controls]': 'frame.menuId',
        '(click)': 'frame.toggleMenu()',
    },
})
export class FrameMenuButton {
    protected readonly frame = inject(ApplicationFrame);
    constructor() {
        this.frame.attachMenuButton(
            inject<ElementRef<HTMLElement>>(ElementRef).nativeElement
        );
    }
}
