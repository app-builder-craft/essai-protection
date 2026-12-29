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
        files: ['src/journal.ts'],
        rules: {
            'no-console': ['error', { allow: ['debug', 'info', 'warn'] }],
        },
    },
    {
        files: ['**/*.html'],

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
            'no-restricted-syntax': ['error', ...TEXT_RULES.angularCode],
        },
    }
);
