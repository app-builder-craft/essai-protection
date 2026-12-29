# Règles du produit

Entrées et contrats approuvés uniquement. Angular et React restent natifs et
séparés. Aucun secret, HAR, environnement réel, appel serveur implicite ni
publication sans accord. Compiler, linter sans avertissement et tester chaque
cible après modification. Lors d’une grosse mise à jour d’Angular, de React ou
d’une bibliothèque d’écrans, prenez des captures avant et après et faites-les
regarder par une personne. Une PR d’écran ne touche pas aux contrôles.

## Aides officielles

Travaille à la racine du produit. `bun run check:workspace` vérifie que les
versions installées sont celles du verrou.

- Angular. Lis d’abord le Markdown indiqué par `angular.bestPractices.path` dans
  `node_modules/@angular/core/package.json`, puis
  [la skill officielle au tag v22.2.4](https://github.com/angular/angular/tree/v22.2.4/skills/dev-skills/angular-developer).
  Si le produit utilise Material, lis ses types et
  [les sources des composants](https://github.com/angular/components) au tag
  `v<version de @angular/material>`.
- Lis
  [les sources de Nx au tag 24.0.7](https://github.com/nrwl/nx/tree/24.0.7/packages).
- Lis
  [la documentation de Vitest au tag v5.1.2](https://github.com/vitest-dev/vitest/tree/v5.1.2/docs).
- Lis
  [les notes de TypeScript 6.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html).
- Playwright. Lis les skills sous `lib/tools/skills` dans le `playwright-core`
  résolu par `@playwright/test → playwright → playwright-core`.

Utilise les types et commandes locales. Signale toute aide manquante. Garde les
données, chemins et code du produit hors des services externes et conserve les
dépendances verrouillées.

## Dessiner un écran

Lis les [règles d’écran](./.atelier/support/regles-ecran.md) avant de dessiner
et adapte-les à l’écran. Dans ta remise, indique les repères dont tu t’écartes
et pourquoi.

## Fautes surprises

- Nouveau module ou gros changement → 24 fautes, quatre groupes de six, chacun
  sur six écrans distincts.
- Droits, connexion, envoi ou suppression → 4 à 8 fautes, même pour un petit
  changement, sur des écrans indépendants par groupe.
- Donne le code et la fiche à un agent neuf. Dis-lui « Sans lire les essais ni
  leur historique, choisis des fautes plausibles, visibles ou qui changent
  l’envoi. »
- Couvre droits, cible, données, erreurs et reprises, listes et filtres, saisie,
  double envoi, sortie, vide/panne, clavier, téléphone et bornes.
- Gèle le JSON sous `tmp/` avant de jouer. Champs `numero`, `groupe`, `fichier`,
  `origine`, `fautif`, `regle`, `effet`, `gravite` (`grave`, `moyenne`,
  `légère`).
- Commit propre et Chromium installé. Lance
  `bun run test:fautes tmp/fautes.json`. Limite de 30 min, abaissable par
  `--limite-minutes`.
- Lis le bilan sous `tmp/`, puis les essais. Juge chaque faute. Note les
  masquages possibles et rejoue la faute seule dans le temps restant.
- Ajoute un essai par faute grave ou moyenne manquée. Pour une moyenne, la
  personne qui relit peut accepter une raison écrite de l’écarter.
- Suis les [cinq règles d’écriture](#cinq-règles-décriture-des-parcours). Prouve
  chaque essai ajouté rouge avec la faute et vert sans elle.
- Dans la PR, joins le tableau des fautes, parcours ou manques et suites
  données. Le pourcentage est indicatif.

## Cinq règles d’écriture des parcours

- Agis sur une autre ligne que la première. Exemple → modifie la deuxième ligne
  et vérifie son identifiant dans `appels`.
- Sélectionne au moins deux options quand l’écran le permet. Exemple → coche
  deux droits et vérifie que les deux partent.
- Change d’avis après un premier choix. Exemple → change de catégorie et vérifie
  que l’ancien sous-choix a disparu de l’envoi.
- Joue les limites. Exemple → envoie zéro, un nom de longueur maximale et un
  champ facultatif vidé, puis retire la dernière ligne de la dernière page.
- Fournis une donnée incomplète ou illisible et vérifie le blocage. Exemple →
  joins un fichier illisible, attends l’erreur et vérifie l’absence d’envoi.
