import type { Routes } from '@angular/router';
import { applicationSessionGuard } from '@socle-coque/session-observatory';

export const appRoutes: Routes = [
    {
        path: 'enter',
        data: { page_id: 'page_c2e42ac0a73b5db1' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_c2e42ac0a73b5db1.route-title:observatory enter`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_c2e42ac0a73b5db1()
            ),
    },
    {
        path: 'agree',
        data: { page_id: 'page_1211fe2b352feadb' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_1211fe2b352feadb.route-title:observatory agree`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_1211fe2b352feadb()
            ),
    },
    {
        path: 'rotate',
        data: { page_id: 'page_22fc70d0f7ccab66' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_22fc70d0f7ccab66.route-title:observatory rotate`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_22fc70d0f7ccab66()
            ),
    },
    {
        path: 'dashboard',
        data: { page_id: 'page_db82390051ad327d' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_db82390051ad327d.route-title:observatory dashboard`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_db82390051ad327d()
            ),
    },
    {
        path: 'catalogue',
        data: { page_id: 'page_145498414439dc94' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_145498414439dc94.route-title:observatory catalogue`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_145498414439dc94()
            ),
    },
    {
        path: 'restricted',
        data: { page_id: 'page_15a5663879d7332a' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_15a5663879d7332a.route-title:observatory restricted`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_15a5663879d7332a()
            ),
    },
    {
        path: 'information',
        data: { page_id: 'page_766056fafb4b4664' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_766056fafb4b4664.route-title:Information information`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_766056fafb4b4664()
            ),
    },
    {
        path: 'faq',
        data: { page_id: 'page_5c00569274d183f4' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_5c00569274d183f4.route-title:Questions fréquentes`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_5c00569274d183f4()
            ),
    },
    {
        path: 'notice-1',
        data: { page_id: 'page_f0839e259af84d47' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_f0839e259af84d47.route-title:Information notice-1`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_f0839e259af84d47()
            ),
    },
    {
        path: 'notice-2',
        data: { page_id: 'page_15ae385da63550fb' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_15ae385da63550fb.route-title:Information notice-2`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_15ae385da63550fb()
            ),
    },
    {
        path: 'notice-3',
        data: { page_id: 'page_9065dcd141175501' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_9065dcd141175501.route-title:Information notice-3`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_9065dcd141175501()
            ),
    },
    {
        path: 'notice-4',
        data: { page_id: 'page_468dc5870ea0942b' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_468dc5870ea0942b.route-title:Information notice-4`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_468dc5870ea0942b()
            ),
    },
    {
        path: 'notice-5',
        data: { page_id: 'page_c8ebd89319ba1abd' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_c8ebd89319ba1abd.route-title:Information notice-5`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_c8ebd89319ba1abd()
            ),
    },
    {
        path: 'notice-6',
        data: { page_id: 'page_646488491b2eb8ca' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_646488491b2eb8ca.route-title:Information notice-6`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_646488491b2eb8ca()
            ),
    },
    {
        path: 'notice-7',
        data: { page_id: 'page_e44e80b80ba66bfe' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_e44e80b80ba66bfe.route-title:Information notice-7`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_e44e80b80ba66bfe()
            ),
    },
    {
        path: 'notice-8',
        data: { page_id: 'page_0ffd67250f4a1ead' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_0ffd67250f4a1ead.route-title:Information notice-8`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_0ffd67250f4a1ead()
            ),
    },
    {
        path: 'notice-9',
        data: { page_id: 'page_efcb70d26f758f94' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_efcb70d26f758f94.route-title:Information notice-9`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_efcb70d26f758f94()
            ),
    },
    {
        path: 'notice-10',
        data: { page_id: 'page_e69d36aace3fb186' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_e69d36aace3fb186.route-title:Information notice-10`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_e69d36aace3fb186()
            ),
    },
    {
        path: 'notice-11',
        data: { page_id: 'page_f1ddae4cb8754333' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_f1ddae4cb8754333.route-title:Information notice-11`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_f1ddae4cb8754333()
            ),
    },
    {
        path: 'instruments/:instrumentId',
        data: { page_id: 'page_bb20e72358232758' },
        canActivate: [applicationSessionGuard],
        title: $localize`:Titre de la route@@page_bb20e72358232758.route-title:observatory detail`,
        loadComponent: () =>
            import('@interface/session-observatory').then((module) =>
                module.pages.page_bb20e72358232758()
            ),
    },
    { path: '**', redirectTo: '/enter' },
];
