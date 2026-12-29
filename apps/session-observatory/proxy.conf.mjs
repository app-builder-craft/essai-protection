// Généré par la coque extérieure (X4-config), possédé et scellé. Proxy du
// serveur de développement : même table de chemins et même forme d'amont que
// le relais nginx. Les cibles viennent du fichier désigné par
// NS_DEV_PROXY_FILE, hors du produit ; sans lui, aucun service n'est relayé.
import { readFileSync, realpathSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const SERVICES = [
    { service_id: 'observatory-service', path: '/api/observatory-service/' },
];
const UPSTREAM = new RegExp(
    '^http://[a-z0-9.-]+(:[0-9]{1,5})?(/[A-Za-z0-9._~-]+)*/$'
);

function fail(message) {
    throw new Error('NS_DEV_PROXY ' + message);
}

export function devProxyConfig(file, productRoot) {
    // Sans fichier, le serveur de développement démarre sans relayer aucun
    // service : on avertit sans bloquer. Un fichier refusé, lui, bloque.
    if (!file) {
        process.stderr.write(
            'NS_DEV_PROXY aucun service relayé : définir NS_DEV_PROXY_FILE (voir proxy.local.example.json)\n'
        );
        return {};
    }
    const real = realpathSync(file);
    const inside = relative(realpathSync(productRoot), real);
    if (!inside.startsWith('..' + sep) && inside !== '..')
        fail('FILE_INSIDE_PRODUCT');
    let targets;
    try {
        targets = JSON.parse(readFileSync(real, 'utf8'));
    } catch {
        fail('FILE_UNREADABLE');
    }
    if (!targets || typeof targets !== 'object' || Array.isArray(targets))
        fail('FILE_INVALID');
    const known = new Set(SERVICES.map((service) => service.service_id));
    for (const key of Object.keys(targets))
        if (!known.has(key))
            fail('UNKNOWN_SERVICE ' + key.replace(/[^a-z0-9-]/g, '?'));
    const config = {};
    for (const { service_id, path } of SERVICES) {
        const upstream = targets[service_id];
        if (typeof upstream !== 'string' || !UPSTREAM.test(upstream))
            fail('INVALID ' + service_id);
        const url = new URL(upstream);
        config[path] = {
            target: url.origin,
            pathRewrite: { ['^' + path]: url.pathname },
            changeOrigin: true,
            ws: false,
        };
    }
    return config;
}

const here = dirname(fileURLToPath(import.meta.url));
export default devProxyConfig(
    process.env.NS_DEV_PROXY_FILE,
    resolve(here, '..', '..')
);
