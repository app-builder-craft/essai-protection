import { ESLint } from 'eslint';
import stylelint from 'stylelint';
import { join, relative, resolve } from 'node:path';
import { lstat, mkdir, mkdtemp, writeFile } from 'node:fs/promises';
const app = 'session-observatory';
const project = 'libs/session-observatory-interface';
const patterns = ['src/**/*.ts', 'src/**/*.html'];
const css = 'src/**/*.css';
const rows = [
    {
        id: 'liaison-hôte',
        rule: 'no-restricted-syntax',
        message:
            'Comparer la liaison hôte à une liaison explicite dans la vue.',
        motif: 'l’état porté par le composant reste difficile à repérer',
        solution:
            'classe liée sur le contrôle, état du composant entier potentiellement légitime',
    },
    {
        id: 'a-href-internal',
        rule: 'no-restricted-syntax',
        message:
            'Vérifier le brouillon avant de garder un rechargement complet.',
        motif: 'une navigation complète peut effacer une saisie',
        solution:
            'A routerLink="/autre" ou R Link to="/autre", rechargement voulu possible',
    },
    {
        id: 'espacement-html',
        rule: 'no-restricted-syntax',
        message: 'Examiner le retrait hérité dans la mise en page.',
        motif: 'le retrait est difficile à ajuster sur petit écran',
        solution: 'classe de mise en page commune',
    },
    {
        id: 'espacement',
        rule: 'declaration-property-value-allowed-list',
        message: 'Comparer cet écart à la grille d’espacement.',
        motif: 'le rythme varie entre deux états',
        solution: 'gap:var(--socle-spacing-base), écart volontaire à examiner',
    },
    {
        id: 'langue-implicite',
        rule: 'no-restricted-syntax',
        message: 'Préciser la langue attendue pour le format.',
        motif: 'la date suit le navigateur et non la langue choisie',
        solution:
            'date.toLocaleDateString(langue), préférence système si explicitement attendue',
    },
];
async function report(
    {
        ESLint,
        stylelint,
        join,
        relative,
        resolve,
        lstat,
        mkdir,
        mkdtemp,
        writeFile,
    },
    { app, project, patterns, css, rows }
) {
    const cwd = process.cwd();
    const root = resolve(cwd, '../..');
    if (relative(root, cwd) !== project)
        throw new Error('INTERFACE_ADVICE_ROOT');
    const eslint = new ESLint({
        cwd,
        overrideConfigFile: resolve(cwd, 'eslint.advice.config.mjs'),
        allowInlineConfig: false,
        errorOnUnmatchedPattern: false,
    });
    const scripts = await eslint.lintFiles(patterns);
    const styles = await stylelint.lint({
        cwd,
        files: css,
        configFile: resolve(cwd, 'stylelint.advice.config.mjs'),
        ignoreDisables: true,
        allowEmptyInput: true,
        formatter: 'json',
    });
    let directory = root;
    for (const part of ['tmp', 'lint-advice', app]) {
        directory = join(directory, part);
        try {
            await mkdir(directory);
        } catch (error) {
            if (error.code !== 'EEXIST') throw error;
        }
        if (!(await lstat(directory)).isDirectory())
            throw new Error('INTERFACE_ADVICE_DIRECTORY');
    }
    const run = await mkdtemp(join(directory, 'run-'));
    const formatter = await eslint.loadFormatter('json');
    await writeFile(join(run, 'eslint.json'), await formatter.format(scripts), {
        flag: 'wx',
    });
    await writeFile(join(run, 'stylelint.json'), styles.report, { flag: 'wx' });
    const advice = [];
    function append(file, issue, row) {
        const path = relative(root, file);
        const { line, column } = issue;
        if (
            !row ||
            !path.startsWith(project + '/src/') ||
            !Number.isInteger(line) ||
            !Number.isInteger(column)
        )
            throw new Error('INTERFACE_ADVICE_DIAGNOSTIC ' + path);
        const { id, message, motif, solution } = row;
        advice.push({
            id,
            path,
            line,
            column,
            severity: 1,
            message,
            motif,
            solution,
        });
    }
    for (const { filePath, messages } of scripts) {
        for (const issue of messages) {
            if (issue.severity !== 1 || issue.fatal)
                throw new Error('INTERFACE_ADVICE_ESLINT ' + issue.message);
            append(
                filePath,
                issue,
                rows.find(
                    (row) =>
                        row.rule === issue.ruleId &&
                        row.message === issue.message
                )
            );
        }
    }
    if (styles.errored) throw new Error('INTERFACE_ADVICE_STYLELINT');
    for (const result of styles.results) {
        if (result.parseErrors.length || result.invalidOptionWarnings.length)
            throw new Error('INTERFACE_ADVICE_STYLELINT');
        for (const issue of result.warnings) {
            if (issue.severity !== 'warning')
                throw new Error('INTERFACE_ADVICE_STYLELINT');
            append(
                result.source,
                issue,
                rows.find((row) => row.rule === issue.rule)
            );
        }
    }
    advice.sort(
        (a, b) =>
            a.path.localeCompare(b.path) ||
            a.line - b.line ||
            a.column - b.column ||
            a.id.localeCompare(b.id)
    );
    const json = JSON.stringify({ advice });
    await writeFile(join(run, 'advice.json'), json + '\n', { flag: 'wx' });
    process.stdout.write(json + '\n');
}
await report(
    {
        ESLint,
        stylelint,
        join,
        relative,
        resolve,
        lstat,
        mkdir,
        mkdtemp,
        writeFile,
    },
    { app, project, patterns, css, rows }
);
