import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { ALTO, ANCHO, dibujar, tramos, type Animo } from '@/lib/mapacheSprite';

const DESCRIPCION: Record<Animo, string> = {
    normal: 'Mapache tranquilo',
    concentrado: 'Mapache leyendo concentrado',
    dormido: 'Mapache dormido',
    feliz: 'Mapache celebrando',
    triste: 'Mapache triste',
    pausado: 'Mapache esperando con un tomate'
};

type Props = { animo: Animo; className?: string };

export default function Mapache({ animo, className }: Props) {
    const pixeles = useMemo(() => tramos(dibujar(animo)), [animo]);

    return (
        <svg
            viewBox={`0 0 ${ANCHO} ${ALTO}`}
            shapeRendering="crispEdges"
            role="img"
            aria-label={DESCRIPCION[animo]}
            className={cn(animo === 'feliz' ? 'mapache-brinca' : 'mapache-respira', className)}
        >
            {pixeles.map((p) => (
                <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={p.ancho} height={1} fill={p.color} />
            ))}
        </svg>
    );
}
