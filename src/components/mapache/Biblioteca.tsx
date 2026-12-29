import {
    dibujarEscena,
    ESCENA_ALTO,
    ESCENA_ANCHO,
    ESTRELLAS,
    HOJAS,
    PARPADOS
} from '@/lib/escenaSprite';
import { PALETA, tramos } from '@/lib/mapacheSprite';

// Fuera del componente: es fija y son 6528 pixeles, no hace falta recorrerlos en cada render
const PIXELES = tramos(dibujarEscena());

export default function Biblioteca({ className }: { className?: string }) {
    return (
        <svg
            viewBox={`0 0 ${ESCENA_ANCHO} ${ESCENA_ALTO}`}
            shapeRendering="crispEdges"
            role="img"
            aria-label="Un mapache lee de noche en su biblioteca, con una lámpara verde, un globo terráqueo y la luna en la ventana"
            className={className}
        >
            {PIXELES.map((p) => (
                <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={p.ancho} height={1} fill={p.color} />
            ))}

            {ESTRELLAS.map(([x, y], i) => (
                <rect
                    key={`e${x}-${y}`}
                    className="escena-estrella"
                    style={{ animationDelay: `${i * -0.8}s` }}
                    x={x} y={y} width={1} height={1} fill="#dfe8ff"
                />
            ))}

            <g className="escena-luz" fill="#ffe9a3">
                <polygon points="74,40 86,40 93,52 67,52" opacity={0.2} />
                <rect x={64} y={52} width={32} height={3} opacity={0.18} />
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
