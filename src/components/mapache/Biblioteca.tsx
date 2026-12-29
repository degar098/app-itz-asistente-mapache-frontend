import { useIdioma } from '@/i18n/IdiomaContext';
import {
    dibujarEscena,
    diferenciaNoche,
    ESCENA_ALTO,
    ESCENA_ANCHO,
    ESTRELLAS,
    HOJAS,
    PARPADOS,
    VENTANA
} from '@/lib/escenaSprite';
import { PALETA, tramos } from '@/lib/mapacheSprite';

// Fuera del componente: es fija y son 6528 pixeles, no hace falta recorrerlos en cada render
const DIA = tramos(dibujarEscena('dia'));
const NOCHE = tramos(diferenciaNoche());

const pintar = (pixeles: typeof DIA) =>
    pixeles.map((p) => (
        <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={p.ancho} height={1} fill={p.color} />
    ));

// De día o de noche según el modo de la página. Se cambia solo con la clase .dark (index.css),
// así también funciona cuando el tema viene del sistema.
export default function Biblioteca({ className }: { className?: string }) {
    const { t } = useIdioma();

    return (
        <svg
            viewBox={`0 0 ${ESCENA_ANCHO} ${ESCENA_ALTO}`}
            shapeRendering="crispEdges"
            role="img"
            aria-label={t.mapache.biblioteca}
            className={className}
        >
            <defs>
                {/* Llega hasta los cerros, para que el sol y la luna salgan de atrás */}
                <clipPath id="cielo">
                    <rect x={VENTANA.x} y={VENTANA.y} width={VENTANA.ancho} height={17} />
                </clipPath>
            </defs>

            {pintar(DIA)}
            <g className="escena-solo-noche">
                <g className="escena-noche">{pintar(NOCHE)}</g>
            </g>

            <g clipPath="url(#cielo)">
                <g className="escena-solo-dia">
                    <g className="escena-astro">
                        <path d="M20 9h3v1h1v1h1v3h-1v1h-1v1h-3v-1h-1v-1h-1v-3h1v-1h1z" fill="#ffd34d" />
                        <rect x={20} y={11} width={2} height={2} fill="#ffeb9c" />
                    </g>
                    <g className="escena-nube" fill="#ffffff">
                        <rect x={9} y={13} width={7} height={2} />
                        <rect x={11} y={12} width={3} height={1} />
                    </g>
                    <g className="escena-nube" style={{ animationDelay: '-22s' }} fill="#eaf7ff">
                        <rect x={9} y={21} width={6} height={2} />
                        <rect x={10} y={20} width={3} height={1} />
                    </g>
                </g>
                <g className="escena-solo-noche">
                    {ESTRELLAS.map(([x, y], i) => (
                        <rect
                            key={`e${x}-${y}`}
                            className="escena-estrella"
                            style={{ animationDelay: `${i * -0.8}s` }}
                            x={x} y={y} width={1} height={1} fill="#dfe8ff"
                        />
                    ))}
                    <g className="escena-astro">
                        <path d="M20 9h3v1h1v1h1v3h-1v1h-1v1h-3v-1h-1v-1h-1v-3h1v-1h1z" fill="#f6e9b8" />
                        <rect x={20} y={11} width={2} height={1} fill="#d9c98f" />
                        <rect x={22} y={14} width={1} height={1} fill="#d9c98f" />
                    </g>
                </g>
            </g>
            {/* La cruz otra vez, el sol y las nubes pasan por detrás */}
            <path d="M16 8h1v22h-1zM8 19h17v1h-17z" fill="#8d5c3f" />

            <polygon className="escena-solo-dia" points="8,34 25,34 40,52 14,52" fill="#fff6cf" opacity={0.14} />
            <g className="escena-solo-noche">
                <g className="escena-luz" fill="#ffe9a3">
                    <polygon points="74,40 86,40 93,52 67,52" opacity={0.2} />
                    <rect x={64} y={52} width={32} height={3} opacity={0.18} />
                </g>
            </g>

            <g className="escena-parpados">
                {PARPADOS.map((ojo) => (
                    <g key={ojo.x}>
                        <rect x={ojo.x} y={ojo.y} width={3} height={2} fill={PALETA.m} />
                        <rect x={ojo.x} y={ojo.y + 1} width={3} height={1} fill={PALETA.w} />
                    </g>
                ))}
            </g>

            {HOJAS.map((hoja, i) => (
                <rect
                    key={`h${hoja.x}`}
                    className="escena-hoja"
                    style={{ animationDelay: `${3 + i * 0.16}s` }}
                    x={hoja.x} y={hoja.y} width={hoja.ancho} height={7} fill="#fffdf6"
                />
            ))}
        </svg>
    );
}
