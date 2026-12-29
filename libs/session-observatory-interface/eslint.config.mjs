import globals from 'globals';
import vitest from '@vitest/eslint-plugin';
import playwright from 'eslint-plugin-playwright';
import angular from 'angular-eslint';
import ts from 'typescript-eslint';
import base, {
    LAYER_CONSTRAINTS,
    INTERFACE_RESTRICTED_SYNTAX,
    SOCLE_COQUE_RESTRICTION,
    INTERFACE_CODE,
    TEXT_RULES,
} from '../../eslint.config.mjs';

export default ts.config(
    ...base,
    {
        languageOptions: {
            parserOptions: { tsconfigRootDir: import.meta.dirname },
        },
    },
    ...ts.configs.recommendedTypeChecked.map((config) => ({
        ...config,
        files: ['**/*.ts'],
    })),
    {
        files: ['**/*.ts'],
        languageOptions: {
            globals: globals.browser,
            parserOptions: { projectService: true },
        },
        rules: INTERFACE_CODE['angular-pwa'].rules,
    },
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
            'no-restricted-syntax': [
                'error',
                ...[
                    {
                        selector:
                            ':matches(ImportDeclaration,ExportNamedDeclaration,ExportAllDeclaration)[source.value=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            ':matches(ImportExpression,TSImportType,TSExternalModuleReference,CallExpression[callee.name="require"]) Literal[value=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)|^@socle-coque\\x2f|-socle[\\x2f\\x5c]src/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            'ImportExpression > TemplateLiteral > TemplateElement[value.cooked=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)|^@socle-coque\\x2f|-socle[\\x2f\\x5c]src/]',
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
                ...INTERFACE_RESTRICTED_SYNTAX,
                ...INTERFACE_CODE['angular-pwa'].code,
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
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        ...SOCLE_COQUE_RESTRICTION.patterns,
                        ...INTERFACE_CODE['angular-pwa'].patterns,
                    ],
                    paths: [
                        ...TEXT_RULES.angularCompilerImports,
                        ...INTERFACE_CODE['angular-pwa'].paths,
                    ],
                },
            ],
            '@typescript-eslint/triple-slash-reference': [
                'error',
                { lib: 'never', path: 'never', types: 'never' },
            ],
        },
    },
    {
        files: ['**/*.html'],

        rules: {
            '@angular-eslint/template/i18n': [
                'error',
                TEXT_RULES.angularTemplate,
            ],
            'no-restricted-syntax': [
                'error',
                ...TEXT_RULES.angularHtml,
                ...INTERFACE_CODE['angular-pwa'].html,
                ...[
                    {
                        selector:
                            'Element[name=/^(?:a|area)$/i] > TextAttribute[name=/^href$/i][value=/^\\s*#/i]',
                        message:
                            "Écrire l’adresse avec anchor('section') du cadre.",
                    },
                    {
                        selector:
                            'Element[name=/^(?:a|area)$/i] > BoundAttribute[name=/^href$/i] LiteralPrimitive[value=/^\\s*#/i]',
                        message:
                            "Écrire l’adresse avec anchor('section') du cadre.",
                    },
                    {
                        selector:
                            'Element[name=/^(?:a|area)$/i] > BoundAttribute[name=/^href$/i] Interpolation[strings.0=/^\\s*#/i]',
                        message:
                            "Écrire l’adresse avec anchor('section') du cadre.",
                    },
                    {
                        selector:
                            'Element[name=/^(?:a|area)$/i] > BoundAttribute[name=/^href$/i] TemplateLiteralElement[text=/^\\s*#/i]',
                        message:
                            "Écrire l’adresse avec anchor('section') du cadre.",
                    },
                ],
            ],
            '@angular-eslint/template/no-any': 'error',
            '@angular-eslint/template/no-outerhtml': 'error',
            '@angular-eslint/template/no-inline-styles': 'error',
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
                            ':matches(ImportDeclaration,ExportNamedDeclaration,ExportAllDeclaration)[source.value=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            ':matches(ImportExpression,TSImportType,TSExternalModuleReference,CallExpression[callee.name="require"]) Literal[value=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)|^@socle-coque\\x2f|-socle[\\x2f\\x5c]src/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            'ImportExpression > TemplateLiteral > TemplateElement[value.cooked=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)|^@socle-coque\\x2f|-socle[\\x2f\\x5c]src/]',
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
                ...INTERFACE_RESTRICTED_SYNTAX,
                ...TEXT_RULES.angularInterface,
                ...TEXT_RULES.angularCode,
                ...INTERFACE_CODE['angular-pwa'].code,
            ],
        },
    },
    {
        files: ['src/**/*.spec.ts'],
        plugins: { vitest },
        rules: {
            ...vitest.configs.recommended.rules,
            ...{
                'vitest/expect-expect': 'error',
                'vitest/no-focused-tests': 'error',
                'vitest/no-disabled-tests': 'error',
                'vitest/warn-todo': 'error',
            },
        },
    },
    {
        files: ['src/**/*.spec.ts'],
        rules: {
            'no-restricted-syntax': [
                'error',
                ...[
                    {
                        selector:
                            ':matches(ImportDeclaration,ExportNamedDeclaration,ExportAllDeclaration)[source.value=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            ':matches(ImportExpression,TSImportType,TSExternalModuleReference,CallExpression[callee.name="require"]) Literal[value=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)|^@socle-coque\\x2f|-socle[\\x2f\\x5c]src/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            'ImportExpression > TemplateLiteral > TemplateElement[value.cooked=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)|^@socle-coque\\x2f|-socle[\\x2f\\x5c]src/]',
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
                ...INTERFACE_RESTRICTED_SYNTAX,
                ...TEXT_RULES.angularInterface,
                ...TEXT_RULES.angularCode,
                ...INTERFACE_CODE['angular-pwa'].code,
                ...[
                    {
                        selector:
                            ':matches(Program:not(:has(ImportDeclaration[source.value!="vitest"] > *[local.name="it"],ImportDeclaration[source.value="vitest"] > *[local.name="it"]:not(ImportSpecifier[imported.name=/^(?:it|test)$/]),VariableDeclarator > *:matches(Identifier[name="it"], :has(Identifier[name="it"])).id,:matches(FunctionDeclaration, FunctionExpression, ClassDeclaration, ClassExpression)[id.name="it"],CatchClause > *:matches(Identifier[name="it"], :has(Identifier[name="it"])).param)) :matches(MemberExpression[object.type="Identifier"][object.name="it"],MemberExpression[object.type="MemberExpression"][object.object.type="Identifier"][object.object.name="it"]:matches([object.computed=false][object.property.name=/^(?:concurrent|sequential)$/],[object.computed=true][object.property.value=/^(?:concurrent|sequential)$/])):not(:function:has(> *:matches(Identifier[name="it"], :has(Identifier[name="it"])).params) *):matches([computed=false][property.name="fails"],[computed=true][property.value="fails"]) > *.property,Program:not(:has(ImportDeclaration[source.value!="vitest"] > *[local.name="it"],ImportDeclaration[source.value="vitest"] > *[local.name="it"]:not(ImportSpecifier[imported.name=/^(?:it|test)$/]),VariableDeclarator > *:matches(Identifier[name="it"], :has(Identifier[name="it"])).id,:matches(FunctionDeclaration, FunctionExpression, ClassDeclaration, ClassExpression)[id.name="it"],CatchClause > *:matches(Identifier[name="it"], :has(Identifier[name="it"])).param)) CallExpression[callee.type="Identifier"][callee.name="it"]:not(:function:has(> *:matches(Identifier[name="it"], :has(Identifier[name="it"])).params) *) > ObjectExpression.arguments:nth-child(2) > Property[value.type="Literal"][value.value=type(boolean)][value.value=true]:matches([computed=false][key.name="fails"],[key.value="fails"]) > *.key,Program:not(:has(ImportDeclaration[source.value!="vitest"] > *[local.name="test"],ImportDeclaration[source.value="vitest"] > *[local.name="test"]:not(ImportSpecifier[imported.name=/^(?:it|test)$/]),VariableDeclarator > *:matches(Identifier[name="test"], :has(Identifier[name="test"])).id,:matches(FunctionDeclaration, FunctionExpression, ClassDeclaration, ClassExpression)[id.name="test"],CatchClause > *:matches(Identifier[name="test"], :has(Identifier[name="test"])).param)) :matches(MemberExpression[object.type="Identifier"][object.name="test"],MemberExpression[object.type="MemberExpression"][object.object.type="Identifier"][object.object.name="test"]:matches([object.computed=false][object.property.name=/^(?:concurrent|sequential)$/],[object.computed=true][object.property.value=/^(?:concurrent|sequential)$/])):not(:function:has(> *:matches(Identifier[name="test"], :has(Identifier[name="test"])).params) *):matches([computed=false][property.name="fails"],[computed=true][property.value="fails"]) > *.property,Program:not(:has(ImportDeclaration[source.value!="vitest"] > *[local.name="test"],ImportDeclaration[source.value="vitest"] > *[local.name="test"]:not(ImportSpecifier[imported.name=/^(?:it|test)$/]),VariableDeclarator > *:matches(Identifier[name="test"], :has(Identifier[name="test"])).id,:matches(FunctionDeclaration, FunctionExpression, ClassDeclaration, ClassExpression)[id.name="test"],CatchClause > *:matches(Identifier[name="test"], :has(Identifier[name="test"])).param)) CallExpression[callee.type="Identifier"][callee.name="test"]:not(:function:has(> *:matches(Identifier[name="test"], :has(Identifier[name="test"])).params) *) > ObjectExpression.arguments:nth-child(2) > Property[value.type="Literal"][value.value=type(boolean)][value.value=true]:matches([computed=false][key.name="fails"],[key.value="fails"]) > *.key)',
                        message: 'Vérifier directement le refus métier.',
                    },
                ],
            ],
        },
    },
    {
        files: ['src/**/*.e2e.ts'],
        plugins: { playwright },
        rules: {
            'playwright/no-page-pause': 'error',
            'no-restricted-properties': [
                ...INTERFACE_CODE['angular-pwa'].rules[
                    'no-restricted-properties'
                ],
                ...[
                    {
                        object: 'test',
                        property: 'skip',
                        message: 'Exécuter les parcours prévus.',
                    },
                    {
                        object: 'test',
                        property: 'only',
                        message: 'Exécuter les parcours prévus.',
                    },
                    {
                        object: 'test',
                        property: 'fixme',
                        message: 'Exécuter les parcours prévus.',
                    },
                    {
                        object: 'test',
                        property: 'fail',
                        message: 'Vérifier le contenu du refus affiché.',
                    },
                ],
            ],
            'no-restricted-syntax': [
                'error',
                ...[
                    {
                        selector:
                            ':matches(ImportDeclaration,ExportNamedDeclaration,ExportAllDeclaration)[source.value=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            ':matches(ImportExpression,TSImportType,TSExternalModuleReference,CallExpression[callee.name="require"]) Literal[value=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)|^@socle-coque\\x2f|-socle[\\x2f\\x5c]src/]',
                        message:
                            'Importer le module public autorisé pour ce projet.',
                    },
                    {
                        selector:
                            'ImportExpression > TemplateLiteral > TemplateElement[value.cooked=/^@socle-client\\x2f(?!session-observatory\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*(?:\\x2f[a-zA-Z0-9_-][a-zA-Z0-9_.-]*)*$)|^@socle-coque\\x2f|-socle[\\x2f\\x5c]src/]',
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
                ...INTERFACE_RESTRICTED_SYNTAX,
                ...TEXT_RULES.angularInterface,
                ...TEXT_RULES.angularCode,
                ...INTERFACE_CODE['angular-pwa'].code,
                ...[
                    {
                        selector:
                            'MemberExpression[object.type="MemberExpression"][object.object.type="Identifier"][object.object.name="test"]:matches([object.computed=false][object.property.name="describe"],[object.computed=true][object.property.value="describe"]):matches([computed=false][property.name=/^(skip|only|fixme)$/],[computed=true][property.value=/^(skip|only|fixme)$/])',
                        message: 'Exécuter tous les parcours prévus du groupe.',
                    },
                    {
                        selector:
                            'CallExpression[callee.type="Identifier"][callee.name="test"] > :matches(ArrowFunctionExpression, FunctionExpression).arguments:last-child > BlockStatement.body[body.length=0]',
                        message: 'Exécuter et vérifier le geste.',
                    },
                ],
            ],
        },
    }
);
