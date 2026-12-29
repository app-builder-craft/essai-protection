import type {
    SessionConfiguration,
    SessionMenuItem,
    SessionRoute,
    SessionStage,
} from './session.types';

export class SessionFailure extends Error {
    constructor(
        readonly code:
            | 'SESSION_REQUIRED'
            | 'SESSION_CHANGED'
            | 'SESSION_RESULT'
            | 'SESSION_ENDPOINT'
    ) {
        super(
            $localize`:Erreur de session@@socle.error.session:La session ne peut pas être utilisée.`
        );
        this.name = 'SessionFailure';
    }
}
export function own(value: unknown, key: string): unknown {
    if (!value || typeof value !== 'object') return undefined;
    const entry = Object.getOwnPropertyDescriptor(value, key);
    if (!entry) return undefined;
    if (!Object.hasOwn(entry, 'value') || !entry.enumerable)
        throw new SessionFailure('SESSION_RESULT');
    return entry.value;
}
export function pointer(value: unknown, path: string): unknown {
    if ((path && !path.startsWith('/')) || /~(?:[^01]|$)/.test(path))
        throw new SessionFailure('SESSION_RESULT');
    let current = value;
    if (!path) return current;
    for (const token of path.slice(1).split('/')) {
        const key = token.replaceAll('~1', '/').replaceAll('~0', '~');
        if (Array.isArray(current) && !/^(0|[1-9][0-9]*)$/.test(key))
            return undefined;
        current = own(current, key);
    }
    return current;
}
export function canonicalPath(value: unknown): string | null {
    return typeof value === 'string' &&
        (value === '/' || /^\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+$/.test(value))
        ? value
        : null;
}
export function snapshot(value: unknown): unknown {
    const ancestors = new WeakSet<object>();
    function clone(current: unknown, depth: number): unknown {
        if (depth > 500) throw new SessionFailure('SESSION_RESULT');
        if (
            current === null ||
            typeof current === 'boolean' ||
            (typeof current === 'number' && Number.isFinite(current))
        )
            return current;
        if (typeof current === 'string') return current;
        if (!current || typeof current !== 'object' || ancestors.has(current))
            throw new SessionFailure('SESSION_RESULT');
        const array = Array.isArray(current);
        if (array && Object.getPrototypeOf(current) !== Array.prototype)
            throw new SessionFailure('SESSION_RESULT');
        if (
            !array &&
            ![Object.prototype, null].includes(Object.getPrototypeOf(current))
        )
            throw new SessionFailure('SESSION_RESULT');
        const keys = Reflect.ownKeys(current);
        if (keys.some((key) => typeof key !== 'string'))
            throw new SessionFailure('SESSION_RESULT');
        ancestors.add(current);
        try {
            if (Array.isArray(current)) {
                if (keys.length !== current.length + 1)
                    throw new SessionFailure('SESSION_RESULT');
                const items: unknown[] = [];
                for (let index = 0; index < current.length; index++) {
                    const item = own(current, String(index));
                    if (item === undefined)
                        throw new SessionFailure('SESSION_RESULT');
                    items.push(clone(item, depth + 1));
                }
                return Object.freeze(items);
            }
            const result: Record<string, unknown> = Object.create(null);
            for (const key of Object.keys(current))
                Object.defineProperty(result, key, {
                    value: clone(own(current, key), depth + 1),
                    enumerable: true,
                });
            if (Object.keys(current).length !== keys.length)
                throw new SessionFailure('SESSION_RESULT');
            return Object.freeze(result);
        } finally {
            ancestors.delete(current);
        }
    }
    return clone(value, 0);
}
export function stringList(value: unknown): readonly string[] {
    if (
        !Array.isArray(value) ||
        value.some((entry: unknown) => typeof entry !== 'string')
    )
        throw new SessionFailure('SESSION_RESULT');
    return Object.freeze(
        value.map((entry: unknown) => {
            if (typeof entry !== 'string')
                throw new SessionFailure('SESSION_RESULT');
            return entry;
        })
    );
}
export function routePermitted(
    route: SessionRoute,
    permissions: readonly string[]
): boolean {
    return (
        route.access.mode !== 'authorized' ||
        route.access.permissions.every((permission) =>
            permissions.includes(permission)
        )
    );
}
export function sessionMenu(
    value: unknown,
    paths: readonly string[],
    permissions: readonly string[],
    config: SessionConfiguration
): readonly SessionMenuItem[] {
    const available: ReadonlySet<string> = new Set<string>(
        config.routes
            .filter(
                (route) =>
                    route.page_id !== config.reconnect_page_id &&
                    !config.stages.some(
                        (stage) => stage.page_id === route.page_id
                    ) &&
                    routePermitted(route, permissions)
            )
            .map((route) => route.path)
    );
    const allowed: ReadonlySet<string> = new Set<string>(
        paths.filter((path) => canonicalPath(path) && available.has(path))
    );
    function visit(
        items: unknown,
        depth: number,
        prefix: string
    ): readonly SessionMenuItem[] {
        if (items === undefined || items === null) return Object.freeze([]);
        if (!Array.isArray(items) || depth > 500)
            throw new SessionFailure('SESSION_RESULT');
        const menu: SessionMenuItem[] = [];
        for (const [index, item] of items.entries()) {
            const label = pointer(item, config.menu.label_pointer);
            if (typeof label !== 'string' || !label.trim())
                throw new SessionFailure('SESSION_RESULT');
            const id = prefix + '-' + index;
            const children: readonly SessionMenuItem[] =
                config.menu.children_pointer === undefined
                    ? Object.freeze([])
                    : visit(
                          pointer(item, config.menu.children_pointer),
                          depth + 1,
                          id
                      );
            const candidate = canonicalPath(
                pointer(item, config.menu.path_pointer)
            );
            const path = candidate && allowed.has(candidate) ? candidate : null;
            if (path || children.length)
                menu.push(
                    Object.freeze({
                        id,
                        label: label.replace(/[\u0000-\u001f\u007f]/g, ' '),
                        path,
                        children,
                    })
                );
        }
        return Object.freeze(menu);
    }
    return visit(value, 0, 'item');
}
// Groupe de menu qui contient la page courante, ou une page sous elle.
export function holdsPage(item: SessionMenuItem, url: string): boolean {
    const current = url.split(/[?#]/)[0];
    return (
        (item.path !== null &&
            (current === item.path || current.startsWith(item.path + '/'))) ||
        item.children.some((child) => holdsPage(child, url))
    );
}
// Frontière du Bearer (décision T-C2, ADR 0108) : règle de valeur R0, segment
// reconnu (C3) et correspondance d'une opération (b′), rendus depuis
// core/path-parameter-value.mjs.
export function pathParameterValueAdmitted(value = '') {
    if (value === '') return false;
    if (
        [...value].some(
            (char) => char < ' ' || (char >= '\u007f' && char <= '\u009f')
        )
    )
        return false;
    try {
        encodeURIComponent(value);
    } catch {
        return false;
    }
    const folded = value.normalize('NFKC');
    return folded !== '.' && folded !== '..' && !/[/\\%;]/.test(folded);
}
function decodedPathSegment(segment = '') {
    try {
        return decodeURIComponent(segment);
    } catch {
        return null;
    }
}
export function pathSegmentRecognized(segment = '') {
    const value = decodedPathSegment(segment);
    return (
        value !== null &&
        encodeURIComponent(value) === segment &&
        pathParameterValueAdmitted(value)
    );
}
function absoluteUrl(value = '') {
    try {
        return new URL(value);
    } catch {
        return null;
    }
}
export function templateRequestMatches(
    url = '',
    method = '',
    operationMethod = '',
    template = '',
    baseUrl = ''
) {
    const target = absoluteUrl(url);
    const base = absoluteUrl(baseUrl);
    if (!target || !base || method !== operationMethod) return false;
    if (target.origin + target.pathname !== url.split(/[?#]/)[0]) return false;
    if (target.hash) return false;
    if (
        !['http:', 'https:'].includes(base.protocol) ||
        base.username ||
        base.password ||
        base.search ||
        base.hash ||
        /[%\\]/.test(base.pathname) ||
        target.origin !== base.origin
    )
        return false;
    const expected = (base.pathname.replace(/\/$/, '') + template).split('/');
    const actual = target.pathname.split('/');
    return (
        expected.length === actual.length &&
        expected.every((segment, index) =>
            /^\{[A-Za-z_][A-Za-z0-9_]*\}$/.test(segment)
                ? pathSegmentRecognized(actual[index])
                : segment === actual[index]
        )
    );
}
function place(
    target: Record<string, unknown>,
    path: string,
    value: unknown
): void {
    const keys = path
        .slice(1)
        .split('/')
        .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~'));
    let node = target;
    for (const key of keys.slice(0, -1)) {
        if (!Object.hasOwn(node, key))
            Object.defineProperty(node, key, {
                value: Object.create(null),
                enumerable: true,
            });
        node = node[key] as Record<string, unknown>;
    }
    Object.defineProperty(node, keys[keys.length - 1], {
        value,
        enumerable: true,
    });
}
function keptMenu(items: unknown, config: SessionConfiguration): unknown {
    if (!Array.isArray(items)) return items ?? null;
    const { label_pointer, path_pointer, children_pointer } = config.menu;
    return items.map((item: unknown) => {
        const kept: Record<string, unknown> = Object.create(null);
        for (const path of [label_pointer, path_pointer, children_pointer]) {
            const value = path === undefined ? undefined : pointer(item, path);
            if (path !== undefined && value !== undefined)
                place(
                    kept,
                    path,
                    path === children_pointer ? keptMenu(value, config) : value
                );
        }
        return kept;
    });
}
// Jeton de session : la règle de l'ouverture, une seule source, relue à la
// reprise de l'onglet.
export function sessionToken(value: unknown): string {
    if (
        typeof value !== 'string' ||
        !value ||
        /\s|[\u0000-\u001f\u007f]/.test(value)
    )
        throw new SessionFailure('SESSION_RESULT');
    return value;
}
// Session gardée dans l'onglet (cadrage § 22) : la PROJECTION exacte de la
// session, jamais la réponse du producteur. Bornée AVANT toute analyse :
// 2 621 440 unités UTF-16, soit les 5 Mio que le navigateur accorde au
// stockage de session d'une origine ; au-delà, rien n'est écrit (mémoire
// seule) et une valeur lue est effacée sans être analysée.
export const TAB_SESSION_VERSION = 1;
export const TAB_SESSION_MAX_CHARS = 2621440;
export const TAB_SESSION_KEY_FAMILY = '-session-v1:';
const TAB_SESSION_FIELDS: readonly string[] = Object.freeze([
    'acknowledged',
    'app',
    'config',
    'menu',
    'paths',
    'permissions',
    'stages',
    'token',
    'v',
]);
export interface TabSession {
    readonly token: string;
    readonly menu: unknown;
    readonly paths: readonly string[];
    readonly permissions: readonly string[];
    readonly stages: Readonly<Record<string, boolean>>;
    readonly acknowledged: ReadonlySet<string>;
}
// Ouverture de session : la projection exacte d'un résultat du producteur déjà
// copié par snapshot (jeton, sujet présent, chemins, permissions, RÉSULTAT de
// chaque prédicat d'étape, menu accepté), jamais la réponse elle-même.
export function projectSession(
    candidate: unknown,
    config: SessionConfiguration
): TabSession {
    const projection = config.projection;
    const token = sessionToken(pointer(candidate, projection.token_pointer));
    const subject = pointer(candidate, projection.subject_pointer);
    if (!subject || typeof subject !== 'object' || Array.isArray(subject))
        throw new SessionFailure('SESSION_RESULT');
    const paths = stringList(
        pointer(candidate, projection.allowed_paths_pointer)
    );
    const permissions: readonly string[] =
        projection.permissions_pointer === undefined
            ? Object.freeze([])
            : stringList(pointer(candidate, projection.permissions_pointer));
    const stages: Record<string, boolean> = Object.create(null);
    for (const stage of config.stages) {
        const value = pointer(candidate, stage.predicate.pointer);
        if (
            value === undefined ||
            (stage.predicate.operator === 'is-true' &&
                typeof value !== 'boolean')
        )
            throw new SessionFailure('SESSION_RESULT');
        stages[stage.id] =
            stage.predicate.operator === 'is-null'
                ? value === null
                : value === true;
    }
    const menu = keptMenu(pointer(candidate, projection.menu_pointer), config);
    sessionMenu(menu, paths, permissions, config);
    return Object.freeze({
        token,
        menu,
        paths,
        permissions,
        stages: Object.freeze(stages),
        acknowledged: new Set<string>(),
    });
}
// Étape en cours, recalculée depuis la projection (attente S2 du lot 4).
export function pendingStage(
    session: TabSession,
    config: SessionConfiguration
): SessionStage | null {
    return (
        config.stages.find(
            (stage) =>
                !session.acknowledged.has(stage.id) &&
                own(session.stages, stage.id) === true
        ) ?? null
    );
}
export function serializeTabSession(
    session: TabSession,
    app: string,
    digest: string
): string {
    return JSON.stringify({
        v: TAB_SESSION_VERSION,
        app,
        token: session.token,
        menu: session.menu ?? null,
        paths: session.paths,
        permissions: session.permissions,
        stages: session.stages,
        acknowledged: [...session.acknowledged].sort(),
        config: digest,
    });
}
// Reprise : chaque contrôle échoue fermé (SessionFailure) ; l'appelant efface
// alors la clé. Les étapes sont exactement celles de la configuration
// COURANTE, et l'empreinte de cette configuration doit être la même.
export function restoreTabSession(
    raw: unknown,
    app: string,
    digest: string,
    config: SessionConfiguration
): TabSession {
    if (typeof raw !== 'string' || raw.length > TAB_SESSION_MAX_CHARS)
        throw new SessionFailure('SESSION_RESULT');
    let parsed: unknown;
    try {
        parsed = JSON.parse(raw);
    } catch {
        throw new SessionFailure('SESSION_RESULT');
    }
    const value = snapshot(parsed);
    if (!value || typeof value !== 'object' || Array.isArray(value))
        throw new SessionFailure('SESSION_RESULT');
    const keys = Object.keys(value).sort();
    if (
        keys.length !== TAB_SESSION_FIELDS.length ||
        keys.some((key, index) => key !== TAB_SESSION_FIELDS[index])
    )
        throw new SessionFailure('SESSION_RESULT');
    if (
        own(value, 'v') !== TAB_SESSION_VERSION ||
        own(value, 'app') !== app ||
        own(value, 'config') !== digest
    )
        throw new SessionFailure('SESSION_RESULT');
    const token = sessionToken(own(value, 'token'));
    const paths = stringList(own(value, 'paths'));
    const permissions = stringList(own(value, 'permissions'));
    const menu = own(value, 'menu');
    sessionMenu(menu, paths, permissions, config);
    const ids = config.stages.map((stage) => stage.id);
    const stages = own(value, 'stages');
    if (
        !stages ||
        typeof stages !== 'object' ||
        Array.isArray(stages) ||
        Object.keys(stages).length !== ids.length ||
        ids.some((id) => typeof own(stages, id) !== 'boolean')
    )
        throw new SessionFailure('SESSION_RESULT');
    const acknowledged = stringList(own(value, 'acknowledged'));
    if (
        acknowledged.some(
            (id, index) =>
                !ids.includes(id) ||
                (index > 0 && acknowledged[index - 1] >= id)
        )
    )
        throw new SessionFailure('SESSION_RESULT');
    return Object.freeze({
        token,
        menu,
        paths,
        permissions,
        stages: stages as Readonly<Record<string, boolean>>,
        acknowledged: new Set<string>(acknowledged),
    });
}
// Clés de la même famille pour cette appli, sous un autre préfixe (restes d'un
// renommage du produit) : effacées au démarrage.
export function staleTabSessionKeys(
    keys: readonly (string | null)[],
    key: string,
    app: string
): readonly string[] {
    const suffix = TAB_SESSION_KEY_FAMILY + app;
    return Object.freeze(
        keys.filter(
            (entry): entry is string =>
                typeof entry === 'string' &&
                entry !== key &&
                entry.endsWith(suffix) &&
                /^[a-z][a-z0-9]{1,5}$/.test(entry.slice(0, -suffix.length))
        )
    );
}
