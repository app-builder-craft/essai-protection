import { chemin } from './aides/catalogue.ts';
export const ouvrirSessionCatalogue = (
    connecter: (options: { paths: string[] }) => Promise<void>
) => connecter({ paths: [chemin] });
export const questionCatalogue = 'Quels objets sont disponibles ?';
