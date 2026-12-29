const rows = {
    'declaration-property-value-disallowed-list': [
        {
            id: 'focus-reserved',
            primary: {
                '/^outline/i': ['/.*/'],
            },
            message: 'Laisser le contour au thème.',
            severity: 'error',
        },
        {
            id: 'système',
            primary: {
                '/.*/': [
                    '/(?:^|[^\\w-])(?:AccentColor|AccentColorText|ActiveBorder|ActiveCaption|ActiveText|AppWorkspace|Background|ButtonBorder|ButtonFace|ButtonHighlight|ButtonShadow|ButtonText|Canvas|CanvasText|CaptionText|Field|FieldText|GrayText|Highlight|HighlightText|InactiveBorder|InactiveCaption|InactiveCaptionText|InfoBackground|InfoText|LinkText|Mark|MarkText|Menu|MenuText|Scrollbar|SelectedItem|SelectedItemText|ThreeDDarkShadow|ThreeDFace|ThreeDHighlight|ThreeDLightShadow|ThreeDShadow|VisitedText|Window|WindowFrame|WindowText)(?![\\w-])/i',
                ],
            },
            message: 'Sélectionner un rôle de la charte active.',
            severity: 'error',
        },
        {
            id: 'adresse-css',
            primary: {
                '/^.+$/': [
                    '/^(?:[^"\']|"(?:[^"\\\\]|\\\\[\\s\\S])*"|\'(?:[^\'\\\\]|\\\\[\\s\\S])*\')*\\burl\\(\\s*["\']?/api(?=[\\x2f?#"\'\\s)])/i',
                    '/image-set\\((?:[^()]|\\([^()]*\\))*(?<!url\\(\\s*)["\'](?:(?:(?:https?|wss?):)?\\x2f\\x2f|/api(?=[\\x2f?#"\']))/i',
                    '/^(?:[^"\']|"(?:[^"\\\\]|\\\\[\\s\\S])*"|\'(?:[^\'\\\\]|\\\\[\\s\\S])*\')*\\\\/',
                ],
            },
            message: 'Référencer un visuel local admis.',
            severity: 'error',
        },
    ],
    'property-no-unknown': [
        {
            id: 'focus-reserved',
            primary: true,
            message: 'Laisser le contour au thème.',
            severity: 'error',
        },
    ],
    'color-no-hex': [
        {
            id: 'hex',
            primary: true,
            message: 'Remplacer le code hexadécimal par son rôle.',
            severity: 'error',
        },
    ],
    'color-named': [
        {
            id: 'nom',
            primary: 'never',
            message: 'Utiliser le rôle de texte adapté.',
            severity: 'error',
        },
    ],
    'function-disallowed-list': [
        {
            id: 'mode-css',
            primary: ['/^light-dark$/i'],
            message: 'Laisser le socle piloter le mode.',
            severity: 'error',
        },
        {
            id: 'élévation',
            primary: ['/^drop-shadow$/i'],
            message: 'Appliquer une élévation définie.',
            severity: 'error',
        },
        {
            id: 'fonction',
            primary: [
                '/^rgb$/i',
                '/^rgba$/i',
                '/^hsl$/i',
                '/^hsla$/i',
                '/^hwb$/i',
                '/^lab$/i',
                '/^lch$/i',
                '/^oklab$/i',
                '/^oklch$/i',
                '/^color$/i',
                '/^color-mix$/i',
                '/^device-cmyk$/i',
            ],
            message: 'Supprimer le mélange hors charte.',
            severity: 'error',
        },
    ],
    'declaration-property-custom-property-allowed-list': [
        {
            id: 'rôle',
            primary: {
                '/^(?:color|text-decoration-color|text-emphasis-color|caret-color)$/i':
                    [
                        '--socle-color-on-primary',
                        '--socle-color-on-primary-container',
                        '--socle-color-on-secondary',
                        '--socle-color-on-secondary-container',
                        '--socle-color-on-tertiary',
                        '--socle-color-on-tertiary-container',
                        '--socle-color-on-error',
                        '--socle-color-on-error-container',
                        '--socle-color-on-success',
                        '--socle-color-on-success-container',
                        '--socle-color-on-warning',
                        '--socle-color-on-warning-container',
                        '--socle-color-on-info',
                        '--socle-color-on-info-container',
                        '--socle-color-on-primary-fixed',
                        '--socle-color-on-secondary-fixed',
                        '--socle-color-on-tertiary-fixed',
                        '--socle-color-on-background',
                        '--socle-color-on-surface',
                        '--socle-color-on-surface-variant',
                        '--socle-color-on-primary-fixed-variant',
                        '--socle-color-on-secondary-fixed-variant',
                        '--socle-color-on-tertiary-fixed-variant',
                        '--socle-color-primary',
                        '--socle-color-secondary',
                        '--socle-color-tertiary',
                        '--socle-color-error',
                        '--socle-color-success',
                        '--socle-color-warning',
                        '--socle-color-info',
                        '--socle-color-inverse-on-surface',
                        '--socle-color-inverse-primary',
                    ],
                '/^background(?:-color)?$/i': [
                    '--socle-color-primary',
                    '--socle-color-primary-container',
                    '--socle-color-secondary',
                    '--socle-color-secondary-container',
                    '--socle-color-tertiary',
                    '--socle-color-tertiary-container',
                    '--socle-color-error',
                    '--socle-color-error-container',
                    '--socle-color-success',
                    '--socle-color-success-container',
                    '--socle-color-warning',
                    '--socle-color-warning-container',
                    '--socle-color-info',
                    '--socle-color-info-container',
                    '--socle-color-primary-fixed',
                    '--socle-color-secondary-fixed',
                    '--socle-color-tertiary-fixed',
                    '--socle-color-background',
                    '--socle-color-surface',
                    '--socle-color-surface-variant',
                    '--socle-color-primary-fixed-dim',
                    '--socle-color-secondary-fixed-dim',
                    '--socle-color-tertiary-fixed-dim',
                    '--socle-color-surface-dim',
                    '--socle-color-surface-bright',
                    '--socle-color-surface-container-lowest',
                    '--socle-color-surface-container-low',
                    '--socle-color-surface-container',
                    '--socle-color-surface-container-high',
                    '--socle-color-surface-container-highest',
                    '--socle-color-inverse-surface',
                ],
                '/^(?:border(?!.*(?:radius|spacing|width|style|collapse|image))|fill$|stroke$)/i':
                    [
                        '--socle-color-outline',
                        '--socle-color-focus',
                        '--socle-color-outline-variant',
                    ],
            },
            message: 'Employer le nom exact du rôle autorisé pour cet usage.',
            severity: 'error',
        },
        {
            id: 'famille',
            primary: {
                '/^font-family$/i': [
                    '--socle-font-family-plain',
                    '--socle-font-family-brand',
                ],
            },
            message: 'Choisir une famille publiée.',
            severity: 'error',
        },
        {
            id: 'échelle',
            primary: {
                '/^font$/i': [
                    '--socle-typography-display-large',
                    '--socle-typography-display-medium',
                    '--socle-typography-display-small',
                    '--socle-typography-headline-large',
                    '--socle-typography-headline-medium',
                    '--socle-typography-headline-small',
                    '--socle-typography-title-large',
                    '--socle-typography-title-medium',
                    '--socle-typography-title-small',
                    '--socle-typography-body-large',
                    '--socle-typography-body-medium',
                    '--socle-typography-body-small',
                    '--socle-typography-label-large',
                    '--socle-typography-label-medium',
                    '--socle-typography-label-small',
                ],
                '/^font-size$/i': [
                    '--socle-typography-display-large-size',
                    '--socle-typography-display-medium-size',
                    '--socle-typography-display-small-size',
                    '--socle-typography-headline-large-size',
                    '--socle-typography-headline-medium-size',
                    '--socle-typography-headline-small-size',
                    '--socle-typography-title-large-size',
                    '--socle-typography-title-medium-size',
                    '--socle-typography-title-small-size',
                    '--socle-typography-body-large-size',
                    '--socle-typography-body-medium-size',
                    '--socle-typography-body-small-size',
                    '--socle-typography-label-large-size',
                    '--socle-typography-label-medium-size',
                    '--socle-typography-label-small-size',
                ],
                '/^line-height$/i': [
                    '--socle-typography-display-large-line-height',
                    '--socle-typography-display-medium-line-height',
                    '--socle-typography-display-small-line-height',
                    '--socle-typography-headline-large-line-height',
                    '--socle-typography-headline-medium-line-height',
                    '--socle-typography-headline-small-line-height',
                    '--socle-typography-title-large-line-height',
                    '--socle-typography-title-medium-line-height',
                    '--socle-typography-title-small-line-height',
                    '--socle-typography-body-large-line-height',
                    '--socle-typography-body-medium-line-height',
                    '--socle-typography-body-small-line-height',
                    '--socle-typography-label-large-line-height',
                    '--socle-typography-label-medium-line-height',
                    '--socle-typography-label-small-line-height',
                    '--tw-leading',
                ],
                '/^letter-spacing$/i': [
                    '--socle-typography-display-large-letter-spacing',
                    '--socle-typography-display-medium-letter-spacing',
                    '--socle-typography-display-small-letter-spacing',
                    '--socle-typography-headline-large-letter-spacing',
                    '--socle-typography-headline-medium-letter-spacing',
                    '--socle-typography-headline-small-letter-spacing',
                    '--socle-typography-title-large-letter-spacing',
                    '--socle-typography-title-medium-letter-spacing',
                    '--socle-typography-title-small-letter-spacing',
                    '--socle-typography-body-large-letter-spacing',
                    '--socle-typography-body-medium-letter-spacing',
                    '--socle-typography-body-small-letter-spacing',
                    '--socle-typography-label-large-letter-spacing',
                    '--socle-typography-label-medium-letter-spacing',
                    '--socle-typography-label-small-letter-spacing',
                    '--tw-tracking',
                ],
                '/^font-weight$/i': [
                    '--socle-typography-display-large-weight',
                    '--socle-typography-display-medium-weight',
                    '--socle-typography-display-small-weight',
                    '--socle-typography-headline-large-weight',
                    '--socle-typography-headline-medium-weight',
                    '--socle-typography-headline-small-weight',
                    '--socle-typography-title-large-weight',
                    '--socle-typography-title-medium-weight',
                    '--socle-typography-title-small-weight',
                    '--socle-typography-body-large-weight',
                    '--socle-typography-body-medium-weight',
                    '--socle-typography-body-small-weight',
                    '--socle-typography-label-large-weight',
                    '--socle-typography-label-medium-weight',
                    '--socle-typography-label-small-weight',
                    '--socle-font-weight-regular',
                    '--socle-font-weight-medium',
                    '--socle-font-weight-bold',
                    '--tw-font-weight',
                ],
            },
            message: 'Utiliser l’échelle typographique.',
            severity: 'error',
        },
        {
            id: 'arrondi',
            primary: {
                '/radius/i': [
                    '--socle-shape-corner-none',
                    '--socle-shape-corner-extra-small',
                    '--socle-shape-corner-small',
                    '--socle-shape-corner-medium',
                    '--socle-shape-corner-large',
                    '--socle-shape-corner-extra-large',
                    '--socle-shape-corner-full',
                ],
            },
            message: 'Choisir un angle du thème.',
            severity: 'error',
        },
        {
            id: 'élévation',
            primary: {
                '/^text-shadow$/i': [
                    '--socle-elevation-level0',
                    '--socle-elevation-level1',
                    '--socle-elevation-level2',
                    '--socle-elevation-level3',
                    '--socle-elevation-level4',
                    '--socle-elevation-level5',
                ],
                '/^box-shadow$/i': [
                    '--socle-elevation-level0',
                    '--socle-elevation-level1',
                    '--socle-elevation-level2',
                    '--socle-elevation-level3',
                    '--socle-elevation-level4',
                    '--socle-elevation-level5',
                    '--tw-inset-shadow',
                    '--tw-inset-ring-shadow',
                    '--tw-ring-offset-shadow',
                    '--tw-ring-shadow',
                    '--tw-shadow',
                ],
            },
            message: 'Appliquer une élévation définie.',
            severity: 'error',
        },
    ],
    'declaration-property-value-allowed-list': [
        {
            id: 'famille',
            primary: {
                '/^font-family$/i': [
                    '/^(?:var\\(\\s*--[\\w-]+\\s*\\)|inherit|initial|unset|revert)$/',
                ],
            },
            message: 'Choisir une famille publiée.',
            severity: 'error',
        },
        {
            id: 'échelle',
            primary: {
                '/^font$/i': ['/^(?:var\\(\\s*--[\\w-]+\\s*\\)|inherit)$/'],
                '/^font-size$/i': [
                    '/^(?:var\\(\\s*--[\\w-]+\\s*\\)|inherit|initial|unset|revert)$/',
                ],
                '/^line-height$/i': [
                    '/^(?:var\\(\\s*--[\\w-]+\\s*\\)|inherit|initial|unset|revert)$/',
                    'var(--tw-leading, var(--socle-typography-display-large-line-height))',
                    'var(--tw-leading, var(--socle-typography-display-medium-line-height))',
                    'var(--tw-leading, var(--socle-typography-display-small-line-height))',
                    'var(--tw-leading, var(--socle-typography-headline-large-line-height))',
                    'var(--tw-leading, var(--socle-typography-headline-medium-line-height))',
                    'var(--tw-leading, var(--socle-typography-headline-small-line-height))',
                    'var(--tw-leading, var(--socle-typography-title-large-line-height))',
                    'var(--tw-leading, var(--socle-typography-title-medium-line-height))',
                    'var(--tw-leading, var(--socle-typography-title-small-line-height))',
                    'var(--tw-leading, var(--socle-typography-body-large-line-height))',
                    'var(--tw-leading, var(--socle-typography-body-medium-line-height))',
                    'var(--tw-leading, var(--socle-typography-body-small-line-height))',
                    'var(--tw-leading, var(--socle-typography-label-large-line-height))',
                    'var(--tw-leading, var(--socle-typography-label-medium-line-height))',
                    'var(--tw-leading, var(--socle-typography-label-small-line-height))',
                ],
                '/^letter-spacing$/i': [
                    '/^(?:var\\(\\s*--[\\w-]+\\s*\\)|inherit|initial|unset|revert)$/',
                    'var(--tw-tracking, var(--socle-typography-display-large-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-display-medium-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-display-small-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-headline-large-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-headline-medium-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-headline-small-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-title-large-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-title-medium-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-title-small-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-body-large-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-body-medium-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-body-small-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-label-large-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-label-medium-letter-spacing))',
                    'var(--tw-tracking, var(--socle-typography-label-small-letter-spacing))',
                ],
                '/^font-weight$/i': [
                    '/^(?:var\\(\\s*--[\\w-]+\\s*\\)|inherit|initial|unset|revert)$/',
                    'var(--tw-font-weight, var(--socle-typography-display-large-weight))',
                    'var(--tw-font-weight, var(--socle-typography-display-medium-weight))',
                    'var(--tw-font-weight, var(--socle-typography-display-small-weight))',
                    'var(--tw-font-weight, var(--socle-typography-headline-large-weight))',
                    'var(--tw-font-weight, var(--socle-typography-headline-medium-weight))',
                    'var(--tw-font-weight, var(--socle-typography-headline-small-weight))',
                    'var(--tw-font-weight, var(--socle-typography-title-large-weight))',
                    'var(--tw-font-weight, var(--socle-typography-title-medium-weight))',
                    'var(--tw-font-weight, var(--socle-typography-title-small-weight))',
                    'var(--tw-font-weight, var(--socle-typography-body-large-weight))',
                    'var(--tw-font-weight, var(--socle-typography-body-medium-weight))',
                    'var(--tw-font-weight, var(--socle-typography-body-small-weight))',
                    'var(--tw-font-weight, var(--socle-typography-label-large-weight))',
                    'var(--tw-font-weight, var(--socle-typography-label-medium-weight))',
                    'var(--tw-font-weight, var(--socle-typography-label-small-weight))',
                    'var(--tw-font-weight, var(--socle-font-weight-regular))',
                    'var(--tw-font-weight, var(--socle-font-weight-medium))',
                    'var(--tw-font-weight, var(--socle-font-weight-bold))',
                ],
            },
            message: 'Utiliser l’échelle typographique.',
            severity: 'error',
        },
        {
            id: 'arrondi',
            primary: {
                '/radius/i': ['/^(?:var\\(\\s*--[\\w-]+\\s*\\)|0)$/'],
            },
            message: 'Choisir un angle du thème.',
            severity: 'error',
        },
        {
            id: 'élévation',
            primary: {
                '/^text-shadow$/i': ['/^(?:var\\(\\s*--[\\w-]+\\s*\\)|none)$/'],
                '/^box-shadow$/i': [
                    '/^(?:var\\(\\s*--[\\w-]+\\s*\\)|none)$/',
                    'var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)',
                ],
                '/^--tw-shadow$/': [
                    'initial',
                    'var(--socle-elevation-level0)',
                    'var(--socle-elevation-level1)',
                    'var(--socle-elevation-level2)',
                    'var(--socle-elevation-level3)',
                    'var(--socle-elevation-level4)',
                    'var(--socle-elevation-level5)',
                ],
            },
            message: 'Appliquer une élévation définie.',
            severity: 'error',
        },
    ],
    'property-disallowed-list': [
        {
            id: 'mode-css',
            primary: ['/^color-scheme$/i'],
            message: 'Laisser le socle piloter le mode.',
            severity: 'error',
        },
    ],
    'media-feature-name-disallowed-list': [
        {
            id: 'mode-css',
            primary: ['/^prefers-color-scheme$/i'],
            message: 'Laisser le socle piloter le mode.',
            severity: 'error',
        },
    ],
    'at-rule-disallowed-list': [
        {
            id: 'police-externe',
            primary: ['/^font-face$/i'],
            message: 'Employer une famille livrée par le thème.',
            severity: 'error',
        },
        {
            id: 'directives-css',
            primary: [
                '/^(?:theme|custom-variant|variant|utility|plugin|config|source|apply|reference|import)$/i',
            ],
            message:
                'Conserver les directives de construction dans le support scellé.',
            severity: 'error',
        },
    ],
    'function-url-scheme-allowed-list': [
        {
            id: 'adresse-css',
            primary: ['data'],
            message: 'Référencer un visuel local admis.',
            severity: 'error',
        },
    ],
    'function-url-no-scheme-relative': [
        {
            id: 'adresse-css',
            primary: true,
            message: 'Référencer un visuel local admis.',
            severity: 'error',
        },
    ],
};

function matches(pattern, text) {
    if (!pattern.startsWith('/')) return pattern === text;
    const end = pattern.lastIndexOf('/');
    return new RegExp(pattern.slice(1, end), pattern.slice(end + 1)).test(text);
}

function setting(rule, variants) {
    const first = variants[0].primary;
    const list = Array.isArray(first);
    const values = variants.map(({ primary }) => primary);
    const option =
        variants.length === 1
            ? first
            : list
              ? values.flat()
              : Object.assign({}, ...values);
    function message(name, value) {
        if (variants.length === 1) return variants[0].message;
        if (rule === 'at-rule-disallowed-list') name = name.replace(/^@/, '');
        const match = variants.find(({ primary }) =>
            list
                ? primary.some((pattern) => matches(pattern, name))
                : Object.entries(primary).some(
                      ([key, patterns]) =>
                          matches(key, name) &&
                          (rule !==
                              'declaration-property-value-disallowed-list' ||
                              patterns.some((pattern) =>
                                  matches(pattern, value)
                              ))
                  )
        );
        if (!match) throw new Error('INTERFACE_STYLE_MESSAGE ' + rule);
        return match.message;
    }
    return [
        option,
        { severity: variants[0].severity, reportDisables: true, message },
    ];
}

export default {
    ignoreDisables: true,
    reportUnscopedDisables: true,
    rules: Object.fromEntries(
        Object.entries(rows).map(([rule, variants]) => [
            rule,
            setting(rule, variants),
        ])
    ),
};
