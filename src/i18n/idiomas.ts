import { de } from './de';
import { en } from './en';
import { es, type Textos } from './es';
import { fr } from './fr';
import { it } from './it';
import { ja } from './ja';
import { zh } from './zh';

export const TEXTOS = { es, en, de, fr, it, zh, ja } satisfies Record<string, Textos>;

export type Idioma = keyof typeof TEXTOS;

// Cada uno con su propio nombre: quien busca 日本語 quizá no entiende "Japonés".
// La etiqueta es para las fechas y el atributo lang de la página.
export const IDIOMAS: { codigo: Idioma; nombre: string; etiqueta: string }[] = [
    { codigo: 'es', nombre: 'Español', etiqueta: 'es-MX' },
    { codigo: 'en', nombre: 'English', etiqueta: 'en-US' },
    { codigo: 'de', nombre: 'Deutsch', etiqueta: 'de-DE' },
    { codigo: 'fr', nombre: 'Français', etiqueta: 'fr-FR' },
    { codigo: 'it', nombre: 'Italiano', etiqueta: 'it-IT' },
    { codigo: 'zh', nombre: '中文（简体）', etiqueta: 'zh-CN' },
    { codigo: 'ja', nombre: '日本語', etiqueta: 'ja-JP' }
];

export const esIdioma = (valor: string | null): valor is Idioma => valor !== null && Object.hasOwn(TEXTOS, valor);
