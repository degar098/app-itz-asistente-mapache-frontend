import { useMemo, useState } from 'react';
import { useIdioma } from '@/i18n/IdiomaContext';
import { formatoMinutos, type Dia } from '@/lib/estadisticas';
import { cn } from '@/lib/utils';

// Tope del eje en minutos. Son valores que se ven bien a la mitad: 3 h -> 1 h 30 min
function techo(maximo: number) {
    const pasos = [30, 60, 120, 180, 240, 360, 480, 600, 720, 960, 1440];
    return pasos.find((p) => p >= maximo) ?? maximo;
}

export default function GraficaMinutos({ dias }: { dias: Dia[] }) {
    const { t: textos, etiqueta } = useIdioma();
    const t = textos.estadisticas;
    const { corta, media, larga } = useMemo(
        () => ({
            corta: new Intl.DateTimeFormat(etiqueta, { weekday: 'short' }),
            media: new Intl.DateTimeFormat(etiqueta, { day: 'numeric', month: 'short' }),
            larga: new Intl.DateTimeFormat(etiqueta, { weekday: 'long', day: 'numeric', month: 'long' })
        }),
        [etiqueta]
    );
    const [activo, setActivo] = useState<number | null>(null);
    const limite = techo(Math.max(...dias.map((d) => d.minutos)));
    const dia = activo === null ? null : dias[activo];
    const muchos = dias.length > 10;

    return (
        <div className="mt-4">
            <div className="flex">
                <div className="relative h-56 w-20 shrink-0 text-xs text-muted-foreground" aria-hidden>
                    {[1, 0.5, 0].map((f) => (
                        <span key={f} className="absolute right-2 -translate-y-1/2 whitespace-nowrap" style={{ top: `${(1 - f) * 100}%` }}>
                            {formatoMinutos(limite * f, t)}
                        </span>
                    ))}
                </div>
                <div className="relative h-56 flex-1" onMouseLeave={() => setActivo(null)}>
                    {[0, 50, 100].map((alto) => (
                        <div key={alto} className="absolute inset-x-0 border-t" style={{ top: `${alto}%` }} />
                    ))}
                    <div className="absolute inset-0 flex">
                        {dias.map((d, i) => (
                            <button
                                key={d.clave}
                                type="button"
                                aria-label={`${larga.format(d.fecha)}: ${formatoMinutos(d.minutos, t)}`}
                                onMouseEnter={() => setActivo(i)}
                                onFocus={() => setActivo(i)}
                                onBlur={() => setActivo(null)}
                                onClick={() => setActivo(i)}
                                className="flex h-full flex-1 items-end justify-center rounded-sm px-px outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <span
                                    className={cn('w-full max-w-6 rounded-t-[4px] bg-barra', activo !== null && activo !== i && 'opacity-50')}
                                    style={{ height: `${(d.minutos / limite) * 100}%` }}
                                />
                            </button>
                        ))}
                    </div>
                    {dia && activo !== null && (
                        <div
                            className="pointer-events-none absolute z-10 rounded-md bg-popover px-3 py-2 text-sm whitespace-nowrap text-popover-foreground shadow-md ring-1 ring-border"
                            style={{
                                top: `calc(${(1 - dia.minutos / limite) * 100}% - 6px)`,
                                left: `${((activo + 0.5) / dias.length) * 100}%`,
                                transform: `translate(${-((activo + 0.5) / dias.length) * 100}%, -100%)`
                            }}
                        >
                            <span className="block font-semibold">{formatoMinutos(dia.minutos, t)}</span>
                            <span className="text-muted-foreground">{larga.format(dia.fecha)}</span>
                        </div>
                    )}
                </div>
            </div>
            <div className="mt-2 ml-20 flex text-xs text-muted-foreground" aria-hidden>
                {dias.map((d, i) => (
                    <span key={d.clave} className="flex min-w-0 flex-1 justify-center whitespace-nowrap">
                        {muchos ? ((dias.length - 1 - i) % 7 === 0 ? media.format(d.fecha) : '') : corta.format(d.fecha)}
                    </span>
                ))}
            </div>
            <details className="mt-4 text-sm">
                <summary className="cursor-pointer text-muted-foreground">{t.verTabla}</summary>
                <table className="mt-2 w-full max-w-md text-left">
                    <thead>
                        <tr className="border-b"><th className="py-1.5">{t.dia}</th><th>{t.pomodoros}</th><th>{t.tiempo}</th></tr>
                    </thead>
                    <tbody>
                        {[...dias].reverse().map((d) => (
                            <tr key={d.clave} className="border-b">
                                <td className="py-1.5">{larga.format(d.fecha)}</td>
                                <td className="tabular-nums">{d.pomodoros}</td>
                                <td className="tabular-nums">{formatoMinutos(d.minutos, t)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </details>
        </div>
    );
}
