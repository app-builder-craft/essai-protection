# Relais de même origine — session-observatory

Généré par la coque extérieure (X4-config), possédé et scellé. Le navigateur ne
connaît que des chemins de même origine ; les adresses des services ne vivent
que dans les variables de l'opérateur, jamais dans ce dépôt.

| Chemin                      | Variable                          |
| --------------------------- | --------------------------------- |
| `/api/observatory-service/` | `NS_UPSTREAM_OBSERVATORY_SERVICE` |

Chaque variable vaut `http://hôte[:port]/` ou `http://hôte[:port]/chemin/`, avec
un `/` final. Une valeur absente, vide ou d'une autre forme fait refuser le
démarrage, avec un message qui nomme la variable sans sa valeur.

## Commande de référence

Après `nx run session-observatory:build:production`, depuis la racine du
produit. Les variables viennent d'un fichier d'environnement **hors du
produit**.

```sh
docker run --rm -p 8080:8080 \
    --env-file <fichier hors du produit> \
    --env NGINX_ENVSUBST_FILTER='^NS_' \
    --env NS_UPSTREAM_OBSERVATORY_SERVICE \
    -v "$PWD/apps/session-observatory/deploy/nginx/templates:/etc/nginx/templates:ro" \
    -v "$PWD/apps/session-observatory/deploy/content-security-policy.conf:/etc/nginx/ns/content-security-policy.conf:ro" \
    -v "$PWD/apps/session-observatory/deploy/security-headers.conf:/etc/nginx/ns/security-headers.conf:ro" \
    -v "$PWD/apps/session-observatory/deploy/nginx/docker-entrypoint.d/15-ns-upstreams.envsh:/docker-entrypoint.d/15-ns-upstreams.envsh:ro" \
    -v "$PWD/dist/apps/session-observatory/browser:/usr/share/nginx/html:ro" \
    nginx:1.31-alpine@sha256:25a0ee122bb000ec1286aa01f6dd34c8e01fb1a2c730e723398c513093cdc2c8
```

La terminaison TLS (et HSTS) est devant ce conteneur ; il fait confiance à
`X-Forwarded-Proto` reçu. La coque ne se republie pas : un produit créé avant
X4-config ne reçoit ces fichiers qu'en recréant son application.

## Développement local

`nx serve session-observatory` relaie les mêmes chemins par `proxy.conf.mjs`,
avec les cibles lues dans le fichier désigné par `NS_DEV_PROXY_FILE`, **hors du
produit** (forme : `proxy.local.example.json`). Différence connue : le proxy de
développement ne réécrit pas un `Location` absolu renvoyé par un service.
