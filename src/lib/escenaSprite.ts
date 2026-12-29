import { ALTO, ANCHO, dibujar, PALETA } from './mapacheSprite';

// Biblioteca del mapache: una cuadrícula de 96 x 68 pixeles armada con rectángulos.
export const ESCENA_ANCHO = 96;
export const ESCENA_ALTO = 68;

const MAPACHE_X = 32;
const MAPACHE_Y = 27;

const C = {
    pared: '#1c2342',
    paredClara: '#232c52',
    cielo: '#0e1530',
    luna: '#f6e9b8',
    lunaSombra: '#d9c98f',
    madera: '#6e4631',
    maderaClara: '#8d5c3f',
    maderaOscura: '#4a2e24',
    fondoLibrero: '#2f2030',
    laton: '#d6a548',
    lampara: '#2f9e5b',
    lamparaClara: '#5cc983',
    mar: '#3f7fc4',
    marOscuro: '#2f5f9a',
    tierra: '#6fb36a',
    papel: '#efe6cf',
    papelSombra: '#cdbf9d',
    rojo: '#c8454a',
    hoja: '#3f9d5a',
    contorno: PALETA.k
};

const LOMOS = ['#a8473f', '#3f6f9e', '#c08a3e', '#4d8a63', '#7a5296', '#b9b2a3', '#91403f', '#345b80'];

type Lienzo = (string | null)[][];

const crear = (): Lienzo =>
    Array.from({ length: ESCENA_ALTO }, () => Array<string | null>(ESCENA_ANCHO).fill(null));

function rect(l: Lienzo, x: number, y: number, ancho: number, alto: number, color: string) {
    for (let j = y; j < y + alto; j++)
        for (let i = x; i < x + ancho; i++)
            if (j >= 0 && j < ESCENA_ALTO && i >= 0 && i < ESCENA_ANCHO) l[j][i] = color;
}

function circulo(l: Lienzo, cx: number, cy: number, r: number, color: string) {
    for (let y = -r; y <= r; y++)
        for (let x = -r; x <= r; x++)
            if (x * x + y * y <= r * r + r * 0.6) rect(l, cx + x, cy + y, 1, 1, color);
}

function ventana(l: Lienzo) {
    rect(l, 5, 5, 23, 28, C.maderaOscura);
    rect(l, 6, 6, 21, 26, C.maderaClara);
    rect(l, 8, 8, 17, 22, C.cielo);
    circulo(l, 21, 13, 3, C.luna);
    rect(l, 20, 12, 2, 1, C.lunaSombra);
    rect(l, 22, 15, 1, 1, C.lunaSombra);
    // cerros
    rect(l, 8, 27, 17, 3, '#182244');
    rect(l, 10, 26, 6, 1, '#182244');
    rect(l, 19, 25, 4, 2, '#182244');
    // cruz de la ventana y repisa
    rect(l, 16, 8, 1, 22, C.maderaClara);
    rect(l, 8, 19, 17, 1, C.maderaClara);
    rect(l, 4, 32, 25, 2, C.madera);
}

function librero(l: Lienzo) {
    rect(l, 33, 2, 61, 50, C.maderaOscura);
    rect(l, 35, 4, 57, 48, C.fondoLibrero);
    const repisas = [17, 31, 45];
    repisas.forEach((base, fila) => {
        let x = 35;
        let i = fila * 3;
        while (x < 91) {
            const ancho = 2 + ((i * 7) % 2);
            const alto = 8 + ((i * 5) % 4);
            // huecos para que no parezca una pared de libros
            if (i % 9 !== 7 && x + ancho <= 92) {
                const color = LOMOS[(i * 3 + fila) % LOMOS.length];
                rect(l, x, base - alto, ancho, alto, color);
                rect(l, x, base - alto + 2, ancho, 1, C.laton);
            }
            x += ancho + (i % 5 === 4 ? 1 : 0);
            i++;
        }
        rect(l, 33, base, 61, 2, C.madera);
        rect(l, 33, base, 61, 1, C.maderaClara);
    });
}

function globo(l: Lienzo) {
    circulo(l, 14, 41, 6, C.contorno);
    circulo(l, 14, 41, 5, C.mar);
    rect(l, 10, 44, 9, 1, C.marOscuro);
    rect(l, 12, 45, 5, 1, C.marOscuro);
    rect(l, 11, 38, 4, 2, C.tierra);
    rect(l, 12, 40, 2, 2, C.tierra);
    rect(l, 13, 42, 2, 2, C.tierra);
    rect(l, 17, 39, 2, 3, C.tierra);
    rect(l, 13, 48, 3, 2, C.laton);
    rect(l, 10, 50, 9, 2, C.laton);
}

function lampara(l: Lienzo) {
    rect(l, 79, 39, 2, 12, C.laton);
    rect(l, 75, 50, 10, 2, C.laton);
    rect(l, 72, 33, 16, 1, C.contorno);
    rect(l, 71, 34, 18, 1, C.lamparaClara);
    rect(l, 70, 35, 20, 3, C.lampara);
    rect(l, 73, 35, 5, 1, C.lamparaClara);
    rect(l, 70, 38, 20, 1, C.contorno);
    rect(l, 74, 39, 12, 1, '#fff1b8');
    rect(l, 87, 39, 1, 4, C.laton);
}

function escritorio(l: Lienzo) {
    rect(l, 0, 52, ESCENA_ANCHO, 1, '#b07a52');
    rect(l, 0, 53, ESCENA_ANCHO, 3, C.maderaClara);
    rect(l, 0, 56, ESCENA_ANCHO, 12, C.madera);
    rect(l, 0, 56, ESCENA_ANCHO, 1, C.maderaOscura);
    // cajones
    for (const x of [6, 36, 66]) {
        rect(l, x, 59, 24, 7, C.maderaOscura);
        rect(l, x + 1, 60, 22, 5, C.maderaClara);
        rect(l, x + 10, 62, 4, 1, C.laton);
    }
}

function objetos(l: Lienzo) {
    // tomate temporizador
    rect(l, 25, 47, 6, 6, C.contorno);
    rect(l, 24, 48, 8, 4, C.contorno);
    rect(l, 25, 48, 6, 4, C.rojo);
    rect(l, 26, 49, 1, 1, '#f3b0ae');
    rect(l, 27, 46, 2, 1, C.hoja);
    rect(l, 26, 47, 4, 1, C.hoja);
    // pergaminos
    rect(l, 1, 49, 8, 3, C.papel);
    rect(l, 1, 51, 8, 1, C.papelSombra);
    rect(l, 8, 49, 1, 3, C.papelSombra);
    rect(l, 4, 49, 1, 3, C.rojo);
    // libros junto a la lámpara
    rect(l, 86, 49, 10, 3, '#345b80');
    rect(l, 87, 50, 9, 1, C.papel);
    rect(l, 88, 46, 8, 3, '#91403f');
    rect(l, 89, 47, 7, 1, C.papel);
}

export function dibujarEscena(): Lienzo {
    const l = crear();
    rect(l, 0, 0, ESCENA_ANCHO, ESCENA_ALTO, C.pared);
    for (let x = 2; x < 33; x += 6) rect(l, x, 0, 1, 52, C.paredClara);
    ventana(l);
    librero(l);
    globo(l);
    lampara(l);

    escritorio(l);
    objetos(l);

    // El mapache va al final para que su libro quede sobre el escritorio
    const mapache = dibujar('concentrado');
    for (let y = 0; y < ALTO; y++)
        for (let x = 0; x < ANCHO; x++) {
            const color = mapache[y][x];
            if (color) l[MAPACHE_Y + y][MAPACHE_X + x] = color;
        }
    return l;
}

// Partes que se mueven, dibujadas encima de la escena
export const ESTRELLAS: [x: number, y: number][] = [[10, 10], [13, 16], [22, 22], [11, 23], [18, 24]];

// Párpados del mapache, para que parpadee de vez en cuando
export const PARPADOS = [
    { x: MAPACHE_X + 9, y: MAPACHE_Y + 10 },
    { x: MAPACHE_X + 20, y: MAPACHE_Y + 10 }
];

// Hoja que pasa de un lado al otro del libro: derecha, centro e izquierda
export const HOJAS = [
    { x: MAPACHE_X + 18, y: MAPACHE_Y + 18, ancho: 3 },
    { x: MAPACHE_X + 15, y: MAPACHE_Y + 17, ancho: 2 },
    { x: MAPACHE_X + 11, y: MAPACHE_Y + 18, ancho: 3 }
];
