import ts from 'typescript-eslint';
import angular from 'angular-eslint';
export default [
    { linterOptions: { noInlineConfig: true } },
    {
        files: ['**/*.ts'],
        languageOptions: { parser: ts.parser },
        rules: {
            'no-restricted-syntax': [
                'warn',
                ...[
                    {
                        selector:
                            "Decorator > CallExpression[callee.name='HostBinding']",
                        message:
                            'Comparer la liaison hôte à une liaison explicite dans la vue.',
                    },
                    {
                        selector:
                            "Decorator > CallExpression[callee.name='HostListener']",
                        message:
                            'Comparer la liaison hôte à une liaison explicite dans la vue.',
                    },
                    {
                        selector:
                            'CallExpression[callee.type="MemberExpression"][callee.property.name=/^toLocale(Date|Time)?String$/][arguments.length=0]',
                        message: 'Préciser la langue attendue pour le format.',
                    },
                    {
                        selector:
                            ':matches(NewExpression,CallExpression)[callee.object.name="Intl"][arguments.length=0]',
                        message: 'Préciser la langue attendue pour le format.',
                    },
                ],
            ],
        },
    },
    {
        files: ['**/*.html'],
        languageOptions: { parser: angular.templateParser },
        rules: {
            'no-restricted-syntax': [
                'warn',
                ...[
                    {
                        selector:
                            "Element[name='a'] > TextAttribute[name='href'][value=/^\\x2f(?!\\x2f)/]",
                        message:
                            'Vérifier le brouillon avant de garder un rechargement complet.',
                    },
                    {
                        selector:
                            ':matches(TextAttribute,BoundAttribute)[name=/^(cellpadding|cellspacing|hspace|vspace)$/i]',
                        message:
                            'Examiner le retrait hérité dans la mise en page.',
                    },
                ],
            ],
        },
    },
];
