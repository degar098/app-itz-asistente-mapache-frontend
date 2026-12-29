import { useMemo } from 'react';
import { useIdioma } from '@/i18n/IdiomaContext';
import { cn } from '@/lib/utils';
import { ALTO, ANCHO, dibujar, tramos, type Animo } from '@/lib/mapacheSprite';

type Props = { animo: Animo; className?: string };

export default function Mapache({ animo, className }: Props) {
    const { t } = useIdioma();
    const pixeles = useMemo(() => tramos(dibujar(animo)), [animo]);

    return (
        <svg
            viewBox={`0 0 ${ANCHO} ${ALTO}`}
            shapeRendering="crispEdges"
            role="img"
            aria-label={t.mapache[animo]}
            className={cn(animo === 'feliz' ? 'mapache-brinca' : 'mapache-respira', className)}
        >
            {pixeles.map((p) => (
                <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={p.ancho} height={1} fill={p.color} />
            ))}
        </svg>
    );
}
