// Mapache en pixel art: cada letra es un pixel de una cuadrícula de 32 x 26.
// La cabeza es simétrica, así que solo se dibuja la mitad izquierda.

export type Animo =
    | 'normal'
    | 'concentrado'
    | 'dormido'
    | 'feliz'
    | 'triste'
    | 'pausado';

export const ANCHO = 32;
export const ALTO = 26;

export const PALETA: Record<string, string> = {
    k: '#232738', // contorno
    g: '#8d94a8', // pelaje
    d: '#6b7288', // pelaje oscuro
    w: '#f3f1ec', // pelaje claro
    m: '#3b4056', // antifaz
    p: '#d8a0a4', // orejas
    n: '#14161f', // nariz y pupilas
    r: '#e5484d', // rojo tomate
    v: '#3f9d5a', // verde
    b: '#3b82f6', // azul
    y: '#f5b83d', // amarillo
    c: '#7cc4f8' // lágrima
};

const CABEZA = [
    '..kkk.......',
    '.kgggk......',
    '.kgpggkkkkkk',
    '.kgppggggggd',
    '.kgpgggggggd',
    '..kggggggggd',
    '..kggwwwwggd',
    '.kggwwwwwwgd',
    '.kgwwmmmmwgd',
    'kggmmmmmmmwd',
    'kgmmmmmmmmww',
    'kwmmmmmmmwww',
    'kwwmmmmmwwww',
    '.kwwwwwwwwnn',
    '.kkwwwwwwwwn',
    '..kkwwwwwwww',
    '...kkkwwwwww',
    '.....kkkkkkk'
];

const CUERPO = [
    '...kgggggggggwwwwwwwwggggggggk..',
    '..kggggggggwwwwwwwwwwwwggggggk..',
    '..kggkggggwwwwwwwwwwwwwwgggkgk..',
    '..kggkggggwwwwwwwwwwwwwwgggkgk..',
    '..kmmkggggwwwwwwwwwwwwwwgggkmk..',
    '..kmmkggggwwwwwwwwwwwwwwgggkmk..',
    '..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..',
    '................................'
];

type Punto = [x: number, y: number, color: string];

// Pinta un bloque de texto a partir de una esquina; el punto es transparente.
function bloque(x0: number, y0: number, filas: string[]): Punto[] {
    return filas.flatMap((fila, dy) =>
        [...fila].flatMap((color, dx): Punto[] =>
            color === '.' ? [] : [[x0 + dx, y0 + dy, color]]
        )
    );
}

const X0 = 4;
const OJO_IZQ = X0 + 5;
const OJO_DER = X0 + 16;

const ojos = (izq: string[], der: string[] = izq) => [
    ...bloque(OJO_IZQ, 9, izq),
    ...bloque(OJO_DER, 9, der)
];
// Ojos cerrados: un pixel más anchos para que se lean bien.
const ojosCerrados = (filas: string[]) => [
    ...bloque(OJO_IZQ - 1, 9, filas),
    ...bloque(OJO_DER, 9, filas)
];
const boca = (filas: string[]) => bloque(X0 + 9, 14, filas);

const ABIERTOS = ojos(['www', 'wnn', 'wnn'], ['www', 'nnw', 'nnw']);
const SONRISA = boca(['..nn..', 'n.nn.n', '.n..n.']);

const DETALLES: Record<Animo, Punto[]> = {
    normal: [...ABIERTOS, ...SONRISA],
    concentrado: [
        ...ojos(['...', 'wnn', 'wnn'], ['...', 'nnw', 'nnw']),
        ...boca(['..nn..', '..nn..', '......']),
        // libro abierto
        ...bloque(8, 19, [
            'kkkkkkkkkkkkkkkk',
            'kbwwwwwkkwwwwwbk',
            'kbwddwwkkwddwwbk',
            'kbwwwwwkkwwwwwbk',
            'kbwdddwkkwdddwbk',
            'kbbbbbbkkbbbbbbk',
            'kkkkkkkkkkkkkkkk'
        ])
    ],
    dormido: [
        ...ojosCerrados(['....', 'w..w', '.ww.']),
        ...boca(['..nn..', '..nn..', '......']),
        // Zzz
        ...bloque(27, 6, ['bbb', '.b.', 'bbb']),
        ...bloque(28, 1, ['bbbb', '..b.', '.b..', 'bbbb'])
    ],
    feliz: [
        ...ojosCerrados(['.ww.', 'w..w', '....']),
        ...boca(['.nnnn.', 'nrrrrn', '.nrrn.']),
        // confeti
        ...([
            [1, 3, 'y'], [2, 8, 'b'], [0, 13, 'r'], [3, 0, 'v'],
            [29, 2, 'r'], [31, 7, 'y'], [28, 11, 'v'], [30, 14, 'b'],
            [15, 0, 'y'], [19, 0, 'r'], [12, 0, 'b']
        ] as Punto[])
    ],
    triste: [
        ...ojos(['...', 'wnn', '.nn'], ['...', 'nnw', 'nn.']),
        ...boca(['..nn..', '.nnnn.', 'n....n']),
        ...bloque(OJO_IZQ, 12, ['c', 'c', 'c'])
    ],
    pausado: [
        ...ojos(['www', 'nnw', 'nnw'], ['www', 'nnw', 'nnw']),
        ...boca(['..nn..', '..nn..', '.nnn..']),
        // tomate
        ...bloque(12, 18, [
            '...vv...',
            '.kvvvvk.',
            'krrvvrrk',
            'krwrrrrk',
            'krrrrrrk',
            '.krrrrk.',
            '..kkkk..'
        ])
    ]
};

// Devuelve la cuadrícula completa del mapache con el ánimo indicado.
export function dibujar(animo: Animo): (string | null)[][] {
    const lienzo: (string | null)[][] = Array.from({ length: ALTO }, () =>
        Array<string | null>(ANCHO).fill(null)
    );
    const pintar = (puntos: Punto[]) => {
        for (const [x, y, color] of puntos) {
            if (y >= 0 && y < ALTO && x >= 0 && x < ANCHO) lienzo[y][x] = PALETA[color];
        }
    };

    pintar(bloque(0, 18, CUERPO));
    pintar(bloque(X0, 0, CABEZA.map((m) => m + [...m].reverse().join(''))));
    pintar(DETALLES[animo]);
    return lienzo;
}

// Une pixeles vecinos del mismo color para dibujar menos rectángulos.
export function tramos(lienzo: (string | null)[][]) {
    const lista: { x: number; y: number; ancho: number; color: string }[] = [];
    lienzo.forEach((fila, y) => {
        let x = 0;
        while (x < fila.length) {
            const color = fila[x];
            let fin = x + 1;
            while (fin < fila.length && fila[fin] === color) fin++;
            if (color) lista.push({ x, y, ancho: fin - x, color });
            x = fin;
        }
    });
    return lista;
}
