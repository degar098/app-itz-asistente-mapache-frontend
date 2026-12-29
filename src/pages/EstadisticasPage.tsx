import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useHistorialSesiones } from '@/api/SesionApi';
import { useGetTareas } from '@/api/TareaApi';
import GraficaMinutos from '@/components/GraficaMinutos';
import Mapache from '@/components/mapache/Mapache';
import { Button } from '@/components/ui/button';
import { calcularRacha, formatoMinutos, minutosPorDia, pomodorosPorTarea } from '@/lib/estadisticas';

const RANGOS = [7, 30];

export default function EstadisticasPage() {
    const { data: sesiones, isLoading, isError, refetch } = useHistorialSesiones();
    const { data: tareas } = useGetTareas();
    const [rango, setRango] = useState(7);
    const navigate = useNavigate();

    if (isLoading) return <p role="status" className="text-muted-foreground">Cargando estadísticas…</p>;
    if (isError || !sesiones)
        return (
            <div>
                <p>No se pudieron cargar tus estadísticas.</p>
                <Button variant="outline" className="mt-3" onClick={() => refetch()}>Intentar de nuevo</Button>
            </div>
        );

    const dias = minutosPorDia(sesiones, rango);
    const minutos = dias.reduce((suma, d) => suma + d.minutos, 0);
    const pomodoros = dias.reduce((suma, d) => suma + d.pomodoros, 0);
    const racha = calcularRacha(sesiones);
    const primerDia = dias[0].fecha.getTime();
    const conteo = pomodorosPorTarea(sesiones.filter((s) => new Date(s.inicia).getTime() >= primerDia));
    const ranking = (tareas ?? [])
        .map((t) => ({ id: t._id, titulo: t.titulo, total: conteo.get(t._id) ?? 0 }))
        .filter((t) => t.total > 0)
        .sort((a, b) => b.total - a.total)
        .slice(0, 5);
    const mayor = ranking[0]?.total ?? 1;

    return (
        <div className="mx-auto flex max-w-4xl flex-col gap-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <h1 className="text-3xl font-bold tracking-tight">Estadísticas</h1>
                <div className="flex gap-1" role="group" aria-label="Periodo">
                    {RANGOS.map((r) => (
                        <Button key={r} size="sm" variant={rango === r ? 'secondary' : 'ghost'}
                            aria-pressed={rango === r} onClick={() => setRango(r)}>
                            Últimos {r} días
                        </Button>
                    ))}
                </div>
            </div>

            <section className="flex flex-wrap items-center gap-6 rounded-lg bg-escena-trabajo p-6">
                <Mapache animo={racha > 0 ? 'feliz' : sesiones.length ? 'triste' : 'normal'} className="w-32" />
                <div>
                    <p className="text-3xl font-extrabold tracking-tight">
                        {racha > 0 ? `${racha} ${racha === 1 ? 'día' : 'días'} de racha` : 'Sin racha por ahora'}
                    </p>
                    <p className="mt-1 text-foreground/80">
                        {pomodoros > 0
                            ? `En los últimos ${rango} días terminaste ${pomodoros} ${pomodoros === 1 ? 'pomodoro' : 'pomodoros'}: ${formatoMinutos(minutos)} de estudio.`
                            : `No hay pomodoros terminados en los últimos ${rango} días.`}
                    </p>
                    {racha === 0 && (
                        <Button className="mt-3" onClick={() => navigate('/pomodoro')}>Hacer un pomodoro</Button>
                    )}
                </div>
            </section>

            {pomodoros > 0 && (
                <section>
                    <h2 className="text-xl font-bold">Minutos de estudio por día</h2>
                    <GraficaMinutos dias={dias} />
                </section>
            )}

            {ranking.length > 0 && (
                <section>
                    <h2 className="text-xl font-bold">Tareas con más pomodoros</h2>
                    <ul className="mt-4 flex flex-col gap-3">
                        {ranking.map((t) => (
                            <li key={t.id}>
                                <div className="flex justify-between gap-4 text-sm">
                                    <span className="truncate">{t.titulo}</span>
                                    <span className="font-semibold tabular-nums">{t.total}</span>
                                </div>
                                <div className="mt-1 h-2.5 rounded-r-[4px] bg-barra" style={{ width: `${(t.total / mayor) * 100}%` }} />
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
}
