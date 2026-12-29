export default {
    defaultSeverity: 'warning',
    rules: {
        'declaration-property-value-allowed-list': [
            {
                '/^(?:(?:margin|padding|inset)(?:-.+)?|(?:row-|column-)?gap)$/i':
                    [
                        '/^\\s*(?:0|auto|var\\(--socle-spacing-[\\w-]+\\)|calc\\(\\s*(?:var\\(--socle-spacing-[\\w-]+\\)\\s*\\*\\s*\\d+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?\\s*\\*\\s*var\\(--socle-spacing-[\\w-]+\\))\\s*\\))(?:\\s+(?:0|auto|var\\(--socle-spacing-[\\w-]+\\)|calc\\(\\s*(?:var\\(--socle-spacing-[\\w-]+\\)\\s*\\*\\s*\\d+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?\\s*\\*\\s*var\\(--socle-spacing-[\\w-]+\\))\\s*\\))){0,3}\\s*$/',
                    ],
            },
            { message: 'Comparer cet écart à la grille d’espacement.' },
        ],
    },
};
