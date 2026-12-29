import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CadreComponent } from '@interface/session-observatory';
import { ApplicationFrame } from '@socle-coque/session-observatory';
import { FrameFailure } from './frame-failure';
import { PageError } from './page-error';
import { pageFailure } from './page-failure';

@Component({
    selector: 'app-root',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [RouterOutlet, CadreComponent, FrameFailure, PageError],
    // Les limites d'erreur sont DANS le bloc différé : dehors, une erreur levée
    // à la création du cadre leur échappe et l'écran reste blanc. Une limite par
    // étage : une page fautive ne fait pas tomber le cadre.
    template: `@defer (on immediate) {
            @boundary {
                <app-cadre>
                    @boundary {
                        @if (failure.url(); as url) {
                            <div class="page-failure" role="alert">
                                @if (outlet.isActivated) {
                                    <p
                                        i18n="
                                            Page non chargée@@socle.page.failed"
                                    >
                                        La page n’a pas pu être chargée.
                                    </p>
                                } @else {
                                    <h1
                                        i18n="
                                            Page non chargée@@socle.page.failed"
                                    >
                                        La page n’a pas pu être chargée.
                                    </h1>
                                }
                                <button
                                    type="button"
                                    (click)="failure.reload(url)"
                                    i18n="
                                        Bouton de rechargement@@socle.page.retry"
                                >
                                    Réessayer
                                </button>
                            </div>
                        }
                        <router-outlet #outlet="outlet" />
                    } @error {
                        <app-page-error [reset]="$reset" />
                    }
                </app-cadre>
            } @error {
                <app-frame-failure [failure]="failure" />
            }
        } @placeholder {
            <div class="socle-boot" aria-hidden="true">
                <div>
                    <span class="socle-boot__indicator"></span
                    ><span class="socle-boot__zone"></span
                    ><span class="socle-boot__zone"></span
                    ><span class="socle-boot__zone"></span>
                </div>
            </div>
        } @error {
            <app-frame-failure [failure]="failure" />
        }`,
    styles: `
        :host {
            display: block;
            min-inline-size: 0;
        }
    `,
})
export class App {
    protected readonly failure = pageFailure();
    // Le moteur naît avec la coque, avant le cadre et sans lui.
    protected readonly frame = inject(ApplicationFrame);
}
