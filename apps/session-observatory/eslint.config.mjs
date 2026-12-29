import angular from 'angular-eslint';
import ts from 'typescript-eslint';
import base, { LAYER_CONSTRAINTS, TEXT_RULES } from '../../eslint.config.mjs';

export default ts.config(
    ...base,
    {
        linterOptions: {
            noInlineConfig: true,
            reportUnusedDisableDirectives: 'error',
        },
    },
    {
        files: ['**/*.ts'],
        extends: [angular.configs.tsRecommended],
        processor: angular.processInlineTemplates,
        rules: {
            '@angular-eslint/directive-selector': [
                'error',
                { type: 'attribute', prefix: 'app', style: 'camelCase' },
            ],
            '@angular-eslint/component-selector': [
                'error',
                { type: 'element', prefix: 'app', style: 'kebab-case' },
            ],
        },
    },
    {
        files: ['**/*.html'],
        extends: [
            angular.configs.templateRecommended,
            angular.configs.templateAccessibility,
        ],
    },
    {
        files: ['**/src/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        '@socle-client/**',
                        '@socle/session-observatory',
                    ],
                },
            ],
            'no-restricted-syntax': [
                'error',
                ...[
                    {
                        selector:
                            ':matches(ImportDeclaration,ExportNamedDeclaration,ExportAllDeclaration)[source.value=/^@socle-client\\x2f/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            ':matches(ImportExpression,TSImportType,TSExternalModuleReference,CallExpression[callee.name="require"]) Literal[value=/^@socle-client\\x2f|^@socle\\x2f|-socle[\\x2f\\x5c]src/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            'ImportExpression > TemplateLiteral > TemplateElement[value.cooked=/^@socle-client\\x2f|^@socle\\x2f|-socle[\\x2f\\x5c]src/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            'ImportExpression:not([source.type="Literal"]):not([source.type="TemplateLiteral"])',
                        message:
                            'Utiliser un spécifieur littéral dans import().',
                    },
                    {
                        selector:
                            'ImportExpression > TemplateLiteral[expressions.length>0]',
                        message:
                            'Utiliser un spécifieur littéral dans import().',
                    },
                ],
            ],
            '@nx/enforce-module-boundaries': [
                'error',
                {
                    allow: [],
                    depConstraints: [
                        ...LAYER_CONSTRAINTS,
                        {
                            sourceTag: 'app:session-observatory',
                            onlyDependOnLibsWithTags: [
                                'app:session-observatory',
                            ],
                        },
                    ],
                },
            ],
        },
    },
    {
        files: ['src/app/app.ts'],
        rules: {
            '@nx/enforce-module-boundaries': [
                'error',
                {
                    allow: [],
                    checkDynamicDependenciesExceptions: [
                        '@interface/session-observatory',
                    ],
                    depConstraints: [
                        ...LAYER_CONSTRAINTS,
                        {
                            sourceTag: 'app:session-observatory',
                            onlyDependOnLibsWithTags: [
                                'app:session-observatory',
                            ],
                        },
                    ],
                },
            ],
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        '@socle-client/**',
                        '@socle/session-observatory',
                    ],
                    paths: [
                        {
                            name: '@interface/session-observatory',
                            allowImportNames: ['CadreComponent'],
                        },
                    ],
                },
            ],
        },
    },
    {
        files: ['**/*.html'],
        ignores: ['**/src/index.html'],
        rules: {
            '@angular-eslint/template/i18n': [
                'error',
                TEXT_RULES.angularTemplate,
            ],
            'no-restricted-syntax': ['error', ...TEXT_RULES.angularHtml],
        },
    },
    {
        files: ['**/*.ts'],
        rules: {
            'no-restricted-syntax': [
                'error',
                ...[
                    {
                        selector:
                            ':matches(ImportDeclaration,ExportNamedDeclaration,ExportAllDeclaration)[source.value=/^@socle-client\\x2f/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            ':matches(ImportExpression,TSImportType,TSExternalModuleReference,CallExpression[callee.name="require"]) Literal[value=/^@socle-client\\x2f|^@socle\\x2f|-socle[\\x2f\\x5c]src/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            'ImportExpression > TemplateLiteral > TemplateElement[value.cooked=/^@socle-client\\x2f|^@socle\\x2f|-socle[\\x2f\\x5c]src/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            'ImportExpression:not([source.type="Literal"]):not([source.type="TemplateLiteral"])',
                        message:
                            'Utiliser un spécifieur littéral dans import().',
                    },
                    {
                        selector:
                            'ImportExpression > TemplateLiteral[expressions.length>0]',
                        message:
                            'Utiliser un spécifieur littéral dans import().',
                    },
                ],
                ...TEXT_RULES.angularCode,
            ],
        },
    }
);
