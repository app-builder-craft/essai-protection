import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstat, readFile, readdir, realpath } from 'node:fs/promises';
import { builtinModules } from 'node:module';
import { basename, dirname, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const packageName = (name) =>
    name.startsWith('@')
        ? name.split('/').slice(0, 2).join('/')
        : name.split('/')[0];
const ignored = new Set([
    '.git',
    'node_modules',
    '.nx',
    '.angular',
    'dist',
    'coverage',
    'tmp',
]);
// Lot 2 : disposition des trois racines d'une appli et alias admis, tirés de
// la source unique de l'atelier (socle-names.mjs) au rendu.
const PATHS = {
    '@socle/*': ['./libs/*-socle/src/index.ts'],
    '@interface/*': ['./libs/*-interface/src/index.ts'],
};
const LOCAL_PATHS = [
    {
        '@socle/*': ['../../libs/*-socle/src/index.ts'],
        '@interface/*': ['../../libs/*-interface/src/index.ts'],
        '@socle-coque/<app>': ['../../libs/<app>-socle/src/coque.ts'],
    },
    {
        '@socle/*': ['../../libs/*-socle/src/index.ts'],
        '@interface/*': ['../../libs/*-interface/src/index.ts'],
        '@socle-client/<app>/*': ['../../libs/<app>-socle/src/client/*'],
    },
];
async function localProjects(name) {
    const tables = JSON.parse(
        JSON.stringify(LOCAL_PATHS).replaceAll('<app>', name)
    );
    const program = JSON.parse(
        await readFile(resolve(root, APPS, name, 'tsconfig.app.json'), 'utf8')
    );
    assert.deepEqual(
        program.compilerOptions.paths,
        { ...tables[0], ...tables[1] },
        'Alias du programme ' + name
    );
    for (const [index, project] of [
        APPS + '/' + name,
        LIBS + '/' + name + SUFFIXES[1],
    ].entries()) {
        const read = async (file) =>
            JSON.parse(await readFile(resolve(root, project, file), 'utf8'));
        const expected = tables[index];
        assert.deepEqual(
            (await read('tsconfig.json')).compilerOptions.paths,
            expected,
            'Alias du projet ' + project
        );
        assert.deepEqual(
            (await read('project.json')).implicitDependencies,
            [name + SUFFIXES[0]],
            'Dépendance du projet ' + project
        );
    }
}
// Copies de travail d'une commande de l'atelier, à côté des racines d'une appli :
// son état d'avant ou d'après. Ce ne sont pas des sources du produit.
const workingTrees = [
    /^\.([a-z][a-z0-9-]*)\.(creation|publication|update)-(candidate|previous|witness)-([a-f0-9]{64})$/,
    /^\.([a-z][a-z0-9-]*)\.rename-(candidate|previous)-([a-f0-9]{64})$/,
];
const workingTree = (directory, name) =>
    [APPS, LIBS].some((space) => directory === resolve(root, space)) &&
    workingTrees.some((tree) => tree.test(name));
function sourceProject(path) {
    const relative = path.slice(root.length + 1);
    const app = appOf(relative);
    if (!app) return;
    const [space, entry] = relative.split('/');
    const project = space + '/' + entry;
    const ui = space === LIBS && entry === app + SUFFIXES[1];
    const shell = space === APPS;
    if (!ui && !shell) return;
    // Les configurations hors des sources sont scellées par exactApplication.
    if (!relative.startsWith(project + '/' + INTERFACE_FREE)) return;
    return { app, project, ui, shell };
}
function localImport(path, name) {
    const origin = sourceProject(path);
    if (!origin) return;
    const { app, project, ui, shell } = origin;
    if (name.startsWith('.')) {
        if (
            !resolve(dirname(path), name).startsWith(
                resolve(root, project) + '/'
            )
        )
            drift('Import relatif inter-projets');
    } else if (ALIAS_SCOPES.some((scope) => name.startsWith(scope))) {
        const prefix = '@socle-client/' + app + '/';
        const client =
            ui &&
            name.startsWith(prefix) &&
            name
                .slice(prefix.length)
                .split('/')
                .every((part) => /^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/.test(part));
        if (!(
            client ||
            (ui && name === '@socle/' + app) ||
            (shell &&
                (name === '@interface/' + app ||
                    name === '@socle-coque/' + app))
        ))
            drift('Alias hors projet');
    }
}

function testingImport(path, name, origin) {
    const essais = resolve(root, origin?.project ?? '.', 'src/essais') + '/';
    const test =
        path.endsWith('.e2e.ts') || (origin?.ui && path.startsWith(essais));
    if (name.startsWith('@socle-testing/')) {
        if (!(origin?.ui && test && name === '@socle-testing/' + origin.app))
            drift('Alias de parcours hors de son essai');
        return true;
    }
    if (
        origin &&
        (name === '@playwright/test' ||
            name === 'playwright' ||
            name === 'playwright-core')
    )
        drift('Importer Playwright depuis le socle de parcours');
    if (
        origin &&
        !test &&
        (name.includes('/essais/') ||
            (name.startsWith('.') &&
                resolve(dirname(path), name).startsWith(essais)) ||
            name.endsWith('.e2e') ||
            name.endsWith('.e2e.ts'))
    )
        drift('Import d’un essai dans la production');
    return false;
}

const ALIAS_SCOPES = [
    '@socle/',
    '@interface/',
    '@socle-coque/',
    '@socle-client/',
];
const APPS = 'apps';
const LIBS = 'libs';
const SUFFIXES = ['-socle', '-interface'];
const INTERFACE_FREE = 'src/';
const APP_MANIFEST = '.atelier/app-manifest.json';

// Écart nommé : la sortie le cite (chemin relatif au produit, rien de local).
export class WorkspaceDrift extends Error {}
const drift = (message) => {
    throw new WorkspaceDrift(message);
};

const interfaceGroups = {
    AT: ['**/*.ts'],
    AH: ['**/*.html'],
    RT: ['**/*.ts', '**/*.tsx'],
    S: 'src/**/*.css',
};
function checkInterfaceFiles(profile, prefix, paths, reject) {
    const { AT, AH, RT, S } = interfaceGroups;
    const patterns =
        profile === 'angular-pwa'
            ? [...AT, ...AH, S]
            : profile === 'react-spa'
              ? [...RT, S]
              : [];
    const extensions = patterns.map((pattern) => {
        const match = /^(?:src\/)?\*\*\/\*(\.[a-z]+)$/.exec(pattern);
        if (!match) throw new Error('INTERFACE_FILE_PATTERN ' + pattern);
        return match[1];
    });
    const invalid = [];
    for (const path of paths) {
        const parts = path.slice(prefix.length).split('/');
        const name = parts.at(-1);
        const example =
            parts.length === 2 &&
            parts[0] === 'essais' &&
            name.endsWith('.exemple.json');
        if (
            !path.startsWith(prefix) ||
            parts.some(
                (part) =>
                    !/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/.test(part) ||
                    /^(?:node_modules|dist)$/i.test(part)
            ) ||
            /\.(?:d|test)\.tsx?$/i.test(name) ||
            /(?:^|\.)config\.tsx?$/i.test(name) ||
            (!example &&
                !extensions.some((extension) => name.endsWith(extension)))
        )
            invalid.push('INTERFACE_FILE_TYPE ' + path);
    }
    if (invalid.length) reject(invalid.sort().join('\n'));
}
function workspacePluginConsumers(plugins, declared) {
    const consumers = new Set();
    for (const entry of plugins ?? []) {
        const plugin = typeof entry === 'string' ? entry : entry?.plugin;
        if (
            typeof plugin !== 'string' ||
            !/^[a-zA-Z0-9@_./-]+$/.test(plugin) ||
            plugin.split('/').some((part) => ['', '.', '..'].includes(part))
        )
            throw new Error('Plugin natif invalide');
        const name = plugin.startsWith('@')
            ? plugin.split('/').slice(0, 2).join('/')
            : plugin.split('/')[0];
        if (!Object.hasOwn(declared, name))
            throw new Error('Plugin non déclaré');
        consumers.add(name);
    }
    return consumers;
}
const interfaceProject = 'libs/<app>-interface';
const INTERFACE_CLIS = [
    {
        target: 'lint-styles',
        package: 'stylelint',
        cwd: '{projectRoot}',
        command:
            'node ../../node_modules/stylelint/bin/stylelint.mjs "src/**/*.css" --config stylelint.config.mjs --max-warnings=0 --allow-empty-input',
    },
];
async function collectProjectConsumers({
    root,
    projectRoot,
    app,
    declared,
    packages,
    consumers,
    hash,
    drift,
}) {
    const projectPath = projectRoot + '/project.json';
    const bytes = await readFile(resolve(root, projectPath));
    const project = JSON.parse(bytes);
    const targets = project.targets ?? {};
    const required =
        projectRoot === interfaceProject.replace('<app>', app.app_name)
            ? INTERFACE_CLIS
            : [];
    // Une autre cible ou un import du même paquet ne remplace pas cette CLI.
    for (const { target } of required) {
        const location = projectPath + ':' + target;
        if (!Object.hasOwn(targets, target))
            drift('Cible CLI requise absente : ' + location);
        if (!Object.hasOwn(targets[target]?.metadata ?? {}, 'cliConsumer'))
            drift('Déclaration CLI requise absente : ' + location);
    }
    for (const [targetName, target] of Object.entries(targets)) {
        if (target.executor) {
            const name = target.executor.split(':')[0];
            assert.ok(Object.hasOwn(declared, name), 'Executor non déclaré');
            consumers.add(name);
        }

        if (!Object.hasOwn(target.metadata ?? {}, 'cliConsumer')) continue;
        const location = projectPath + ':' + targetName;
        const file = app.generated_files.find(
            ({ path }) => path === projectPath
        );
        if (!file || hash(bytes) !== file.sha256)
            drift('Déclaration CLI hors inventaire ou empreinte : ' + location);
        const name = target.metadata.cliConsumer;
        if (
            typeof name !== 'string' ||
            !/^(?:@[a-z0-9_-][a-z0-9._-]*\/)?[a-z0-9_-][a-z0-9._-]*$/.test(
                name
            ) ||
            !Object.hasOwn(declared, name) ||
            !Object.hasOwn(packages, name)
        )
            drift('Paquet CLI non déclaré : ' + location);

        const { options } = target;
        const expected = required.find((cli) => cli.target === targetName);
        if (
            expected &&
            (name !== expected.package ||
                options?.cwd !== expected.cwd ||
                options?.command !== expected.command)
        )
            drift('Commande CLI incompatible : ' + location);
        const cwd =
            options?.cwd === '{projectRoot}'
                ? projectRoot
                : (options?.cwd ?? '.');
        // Invocation directe de Node. Un argument, une chaîne ou une seconde
        // commande qui cite le binaire ne constitue pas un consommateur.
        const command =
            typeof options?.command === 'string' &&
            options.command.match(
                /^node[ \t]+([\w@./-]+)(?:[ \t]+(?:[\w@./:=,+%*?-]+|"[\w@./:=,+%*? -]+"|'[\w@./:=,+%*? -]+'))*$/
            );
        if (
            target.executor !== 'nx:run-commands' ||
            options?.commands !== undefined ||
            Object.keys(target.configurations ?? {}).length !== 0 ||
            (cwd !== '.' && cwd !== projectRoot) ||
            !command
        )
            drift('Commande CLI incompatible : ' + location);

        const modules = resolve(root, 'node_modules');
        const packagePath = 'node_modules/' + name + '/';
        const tool = Object.values(packages[name].bin ?? {}).find(
            ({ path }) =>
                typeof path === 'string' &&
                path
                    .split('/')
                    .every(
                        (part) =>
                            /^[\w.-]+$/.test(part) &&
                            part !== '.' &&
                            part !== '..'
                    ) &&
                posix.relative(cwd, packagePath + path) === command[1]
        );
        if (!tool) drift('Commande CLI incompatible : ' + location);
        let physicalPackage;
        let physicalBin;
        try {
            physicalPackage = await realpath(resolve(root, packagePath));
            physicalBin = await realpath(resolve(physicalPackage, tool.path));
        } catch {
            drift('Binaire CLI absent : ' + location);
        }
        if (
            !physicalPackage.startsWith(modules + '/') ||
            physicalBin !== resolve(physicalPackage, tool.path)
        )
            drift('Chemin du binaire CLI invalide : ' + location);
        if (hash(await readFile(physicalBin)) !== tool.sha256)
            drift('Empreinte du binaire CLI invalide : ' + location);
        consumers.add(name);
    }
}

function stableStringify(value) {
    if (Array.isArray(value)) {
        return `[${value.map(stableStringify).join(',')}]`;
    }
    if (value !== null && typeof value === 'object') {
        const entries = Object.entries(value)
            .sort(([left], [right]) => left.localeCompare(right))
            .map(
                ([key, child]) =>
                    `${JSON.stringify(key)}:${stableStringify(child)}`
            );
        return `{${entries.join(',')}}`;
    }
    return JSON.stringify(value);
}

// Appli d'un chemin relatif au produit : sa coque, ou l'une de ses deux
// bibliothèques.
function appOf(path) {
    const [space, entry] = path.split('/');
    if (space === APPS) return entry ?? null;
    if (space === LIBS && entry)
        for (const suffix of SUFFIXES)
            if (entry.endsWith(suffix)) return entry.slice(0, -suffix.length);
    return null;
}

async function treeFiles(directory, prefix, found) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const path = prefix + entry.name;
        if (entry.isSymbolicLink())
            drift('Lien dans une racine de l’appli : ' + path);
        if (entry.isDirectory())
            await treeFiles(resolve(directory, entry.name), path + '/', found);
        else if (entry.isFile()) found.push(path);
        else drift('Entrée spéciale dans une racine de l’appli : ' + path);
    }
    return found;
}

// Lot 2 (v1 §4.2, V3.1 point 4) : coque et socle EXACTS ; interface exacte
// hors de ses sources, libres. Tout fichier possédé est vérifié par empreinte.
async function exactApplication(app) {
    const free = [];
    const owned = new Map(app.generated_files.map((file) => [file.path, file]));
    for (const file of app.generated_files) {
        let bytes;
        try {
            bytes = await readFile(resolve(root, file.path));
        } catch {
            drift('Fichier possédé absent : ' + file.path);
        }
        if (hash(bytes) !== file.sha256)
            drift('Fichier possédé modifié hors du générateur : ' + file.path);
    }
    const { seal_sha256: seal, ...ownership } = app.ownership ?? {};
    if (!seal || hash(stableStringify({ ...app, ownership })) !== seal)
        drift('Sceau de l’appli invalide : ' + app.app_name);
    const roots = [
        APPS + '/' + app.app_name,
        ...SUFFIXES.map((suffix) => LIBS + '/' + app.app_name + suffix),
    ];
    for (const [index, prefix] of roots.entries()) {
        for (const path of await treeFiles(
            resolve(root, prefix),
            prefix + '/',
            []
        )) {
            if (owned.has(path) || path === roots[0] + '/' + APP_MANIFEST)
                continue;
            if (index === 2 && path.startsWith(prefix + '/' + INTERFACE_FREE))
                free.push(path);
            else drift('Fichier ajouté hors du générateur : ' + path);
        }
    }
    checkInterfaceFiles(
        app.profile,
        roots[2] + '/' + INTERFACE_FREE,
        free,
        drift
    );
    for (const path of free) {
        if (
            !/\.(?:js|jsx|mjs|cjs|ts|tsx|mts|cts|html|css|scss|json)$/.test(
                path
            )
        )
            drift('Extension de source inconnue : ' + path);
        if (/^(?:package|tsconfig.*)\.json$/is.test(basename(path)))
            drift('Configuration interdite dans les sources libres : ' + path);
    }
    return roots;
}

async function sources(directory, found, expected) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const path = resolve(directory, entry.name);
        assert.equal(entry.isSymbolicLink(), false, 'Lien dans les sources');
        if (entry.isDirectory()) {
            if (
                directory === root
                    ? !ignored.has(entry.name)
                    : !workingTree(directory, entry.name)
            )
                await sources(path, found, expected);
        } else if (
            entry.isFile() &&
            /\.(?:js|jsx|mjs|cjs|ts|tsx|mts|cts|html|css|scss)$/.test(
                entry.name
            )
        ) {
            const content = await readFile(path, 'utf8');
            const lines =
                content.split('\n').length - (content.endsWith('\n') ? 1 : 0);
            if (expected.has(path))
                assert.equal(
                    hash(content),
                    expected.get(path),
                    'Octets du socle'
                );
            else if (lines > 800)
                drift(
                    'Poids source : ' +
                        path.slice(root.length + 1) +
                        ', ' +
                        lines +
                        ' lignes pour 800 au plus'
                );
            found.push([path, content]);
        }
    }
}

function inspectSources(found, declared, consumers) {
    for (const [path, content] of found) {
        if (!/\.(?:js|jsx|mjs|cjs|ts|tsx|mts|cts)$/.test(path)) continue;
        const origin = sourceProject(path);
        const ast = ts.createSourceFile(
            path,
            content,
            ts.ScriptTarget.Latest,
            true
        );
        function inspect(node) {
            let name;
            if (
                (ts.isImportDeclaration(node) ||
                    ts.isExportDeclaration(node)) &&
                node.moduleSpecifier &&
                ts.isStringLiteral(node.moduleSpecifier)
            )
                name = node.moduleSpecifier.text;
            if (
                origin &&
                ['interface'].includes(origin.ui ? 'interface' : 'coque') &&
                ts.isMetaProperty(node) &&
                node.keywordToken === ts.SyntaxKind.ImportKeyword
            )
                drift('import.meta interdit dans une interface');
            if (
                origin &&
                ['interface', 'coque'].includes(
                    origin.ui ? 'interface' : 'coque'
                ) &&
                ts.isCallExpression(node) &&
                node.expression.kind === ts.SyntaxKind.ImportKeyword &&
                (!node.arguments[0] ||
                    !ts.isStringLiteralLike(node.arguments[0]))
            )
                drift('Import calculé interdit');
            if (
                ts.isImportTypeNode(node) &&
                ts.isLiteralTypeNode(node.argument) &&
                ts.isStringLiteralLike(node.argument.literal)
            )
                name = node.argument.literal.text;
            if (
                ts.isImportEqualsDeclaration(node) &&
                ts.isExternalModuleReference(node.moduleReference)
            )
                name = node.moduleReference.expression?.text;
            if (
                ts.isCallExpression(node) &&
                (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
                    (ts.isIdentifier(node.expression) &&
                        node.expression.text === 'require')) &&
                node.arguments[0] &&
                ts.isStringLiteralLike(node.arguments[0])
            )
                name = node.arguments[0].text;
            if (name) {
                if (testingImport(path, name, origin)) {
                    ts.forEachChild(node, inspect);
                    return;
                }
                localImport(path, name);
                if (name.startsWith('.')) {
                    assert.ok(
                        resolve(dirname(path), name).startsWith(root + '/'),
                        'Import relatif hors produit'
                    );
                } else if (
                    ALIAS_SCOPES.some((scope) => name.startsWith(scope))
                ) {
                    // Alias du socle et de l'interface : résolus par les tsconfig,
                    // jamais un paquet (garde du catalogue de l'atelier).
                } else if (
                    !name.startsWith('node:') &&
                    !builtinModules.includes(name)
                ) {
                    assert.ok(
                        !name.startsWith('/') && !name.includes(':'),
                        'Import extérieur'
                    );
                    const consumer = packageName(name);
                    assert.ok(
                        Object.hasOwn(declared, consumer),
                        'Import non déclaré'
                    );
                    consumers.add(consumer);
                    const owner = appOf(path.slice(root.length + 1));
                    if (owner && path.includes('/src/')) {
                        const app = JSON.parse(
                            ts.sys.readFile(
                                resolve(root, APPS, owner, APP_MANIFEST)
                            ) ?? '{}'
                        );
                        if (app.profile === 'angular-pwa')
                            assert.ok(
                                !/^react(?:$|-|\/)/.test(name),
                                'Import React dans Angular'
                            );
                        if (app.profile === 'react-spa')
                            assert.ok(
                                !name.startsWith('@angular/'),
                                'Import Angular dans React'
                            );
                    }
                }
            }
            ts.forEachChild(node, inspect);
        }
        inspect(ast);
    }
}
export async function checkWorkspace() {
    const pkg = JSON.parse(
        await readFile(resolve(root, 'package.json'), 'utf8')
    );
    const manifest = JSON.parse(
        await readFile(
            resolve(root, '.atelier/application-workspace.json'),
            'utf8'
        )
    );
    const declared = { ...pkg.dependencies, ...pkg.devDependencies };
    assert.equal(manifest.kind, 'application-workspace-manifest');
    assert.deepEqual(
        Object.keys(declared).sort(),
        Object.keys(manifest.packages).sort(),
        'Fermeture des packages'
    );
    for (const file of manifest.files) {
        assert.equal(
            hash(await readFile(resolve(root, file.path))),
            file.sha256,
            'Configuration modifiée'
        );
    }
    for (const [name, version] of Object.entries(declared)) {
        assert.match(version, /^\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?$/);
        assert.equal(version, manifest.packages[name].version);
        const path = resolve(root, 'node_modules', name, 'package.json');
        const physical = await realpath(path);
        assert.ok(
            physical.startsWith(resolve(root, 'node_modules') + '/'),
            'Dépendance hors produit'
        );
        assert.equal(
            JSON.parse(await readFile(path, 'utf8')).version,
            version,
            'Version installée'
        );
    }
    const base = JSON.parse(
        await readFile(resolve(root, 'tsconfig.base.json'), 'utf8')
    );
    assert.equal(base.compilerOptions.strict, true);
    assert.deepEqual(base.compilerOptions.paths, PATHS, 'Alias du produit');
    assert.equal(base.extends, undefined);
    const found = [];
    const expected = new Map();
    for (const entry of await readdir(resolve(root, APPS), {
        withFileTypes: true,
    })) {
        if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
        const app = JSON.parse(
            await readFile(
                resolve(root, APPS, entry.name, APP_MANIFEST),
                'utf8'
            )
        );
        assert.equal(app.app_name, entry.name, 'Nom du manifeste');
        await exactApplication(app);
        await localProjects(entry.name);
        const prefix = LIBS + '/' + entry.name + SUFFIXES[0] + '/';
        for (const file of app.generated_files)
            if (file.path.startsWith(prefix))
                expected.set(resolve(root, file.path), file.sha256);
    }
    await sources(root, found, expected);
    const nx = JSON.parse(await readFile(resolve(root, 'nx.json'), 'utf8'));
    const consumers = workspacePluginConsumers(nx.plugins, declared);
    inspectSources(found, declared, consumers);
    const profiles = new Set();
    const names = new Set();
    for (const entry of await readdir(resolve(root, 'apps'), {
        withFileTypes: true,
    })) {
        if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
        const appRoot = resolve(root, 'apps', entry.name);
        const app = JSON.parse(
            await readFile(
                resolve(appRoot, '.atelier/app-manifest.json'),
                'utf8'
            )
        );
        profiles.add(app.profile);
        names.add(entry.name);
        // Lot 2, commit 3 : la fraîcheur des sources liées est vérifiée par
        // appli, dans `check-socle.mjs` (`staleSources`, liaison `sources`).
        for (const projectRoot of await exactApplication(app)) {
            await collectProjectConsumers({
                root,
                projectRoot,
                app,
                declared,
                packages: manifest.packages,
                consumers,
                hash,
                drift,
            });
        }
    }
    try {
        for (const entry of await readdir(resolve(root, LIBS), {
            withFileTypes: true,
        })) {
            if (entry.name.startsWith('.')) continue;
            const owner = appOf(LIBS + '/' + entry.name);
            if (!entry.isDirectory() || !owner || !names.has(owner))
                drift(
                    'Entrée de bibliothèque sans appli : ' +
                        LIBS +
                        '/' +
                        entry.name
                );
        }
    } catch (error) {
        if (error instanceof WorkspaceDrift || error?.code !== 'ENOENT')
            throw error;
    }
    const native = new Set([
        'nx',
        'typescript',
        'eslint',
        'prettier',
        'jsdom',
        'sass',
        'vite',
        'tslib',
        '@types/node',
        '@types/react',
        '@types/react-dom',
        '@nx/react',
        '@angular/compiler',
        '@angular/compiler-cli',
        '@angular/localize',
        '@angular-devkit/core',
        '@angular-devkit/architect',
        'rxjs',
    ]);
    // The prepared workspace may contain the qualified build-tool union
    // before its second application exists. Enforce actual consumers once
    // each declared profile has an application; never permit an extra package.
    if (manifest.profiles.every((profile) => profiles.has(profile))) {
        for (const name of Object.keys(declared))
            assert.ok(
                consumers.has(name) || native.has(name),
                'Paquet direct sans consommateur'
            );
    }
    assert.ok(
        (await lstat(resolve(root, 'bun.lock'))).isFile(),
        'Verrou requis'
    );
    process.stdout.write(
        'Workspace : configurations, imports, versions et poids vérifiés.\n'
    );
}

if (
    process.argv[1] &&
    resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
    checkWorkspace().catch((error) => {
        process.stderr.write(
            error instanceof WorkspaceDrift
                ? 'Échec du contrat workspace : ' + error.message + '.\n'
                : 'Échec du contrat workspace.\n'
        );
        process.exitCode = 1;
    });
}
