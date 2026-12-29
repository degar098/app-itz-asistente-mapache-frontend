import { useState } from 'react';
import { Bell } from 'lucide-react';
import { useHistorialSesiones } from '@/api/SesionApi';
import { useGetTareas } from '@/api/TareaApi';
import type { TipoSesion } from '@/api/types';
import Mapache from '@/components/mapache/Mapache';
import SelectNativo from '@/components/SelectNativo';
import { Button } from '@/components/ui/button';
import { DURACIONES, formatoReloj, usePomodoro, type Fase } from '@/context/PomodoroContext';
import type { Textos } from '@/i18n/es';
import { useIdioma } from '@/i18n/IdiomaContext';
import { permisoNotificaciones } from '@/lib/avisos';
import { calcularRacha, pomodorosTerminados } from '@/lib/estadisticas';
import type { Animo } from '@/lib/mapacheSprite';
import { cn } from '@/lib/utils';

const ESCENAS: Record<TipoSesion, string> = {
    'trabajo': 'bg-escena-trabajo',
    'descanso corto': 'bg-escena-corto',
    'descanso largo': 'bg-escena-largo'
};

function estadoDelMapache(fase: Fase, modo: TipoSesion, rachaRota: boolean): { animo: Animo; frase: keyof Textos['pomodoro']['frases'] } {
    if (fase === 'corriendo')
        return modo === 'trabajo'
            ? { animo: 'concentrado', frase: 'leyendo' }
            : { animo: 'dormido', frase: 'descansando' };
    if (fase === 'pausado') return { animo: 'pausado', frase: 'pausado' };
    if (fase === 'terminado')
        return modo === 'trabajo'
            ? { animo: 'normal', frase: 'terminoDescanso' }
            : { animo: 'feliz', frase: 'terminoTrabajo' };
    if (modo !== 'trabajo') return { animo: 'normal', frase: 'respiro' };
    if (rachaRota) return { animo: 'triste', frase: 'rachaRota' };
    return { animo: 'normal', frase: 'hoy' };
}

export default function PomodoroPage() {
    const p = usePomodoro();
    const { t: textos } = useIdioma();
    const t = textos.pomodoro;
    const { data: historial, isError } = useHistorialSesiones();
    const { data: tareas } = useGetTareas();
    const [permiso, setPermiso] = useState<string>(permisoNotificaciones);

    const enCurso = p.fase === 'corriendo' || p.fase === 'pausado';
    const pendientes = tareas?.filter((tarea) => tarea.estatus === 'pendiente' || tarea._id === p.tareaId) ?? [];
    const tareaElegida = pendientes.some((tarea) => tarea._id === p.tareaId) ? p.tareaId : null;
    const racha = calcularRacha(historial ?? []);
    const rachaRota = racha === 0 && pomodorosTerminados(historial ?? []).length > 0;
    const { animo, frase } = estadoDelMapache(p.fase, p.modo, rachaRota);
    const titulos = new Map(tareas?.map((tarea) => [tarea._id, tarea.titulo]));

    return (
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr]">
            <section
                aria-labelledby="titulo-pomodoro"
                className={cn('flex min-w-0 flex-col items-center gap-5 rounded-lg px-4 py-6 transition-colors duration-500 sm:px-8', ESCENAS[p.modo])}
            >
                <h1 id="titulo-pomodoro" className="sr-only">{t.titulo}</h1>

                <div className="flex flex-wrap justify-center gap-1" role="group" aria-label={t.tipoSesion}>
                    {(Object.keys(DURACIONES) as TipoSesion[]).map((modo) => (
                        <Button
                            key={modo}
                            variant={p.modo === modo ? 'default' : 'ghost'}
                            aria-pressed={p.modo === modo}
                            disabled={enCurso && p.modo !== modo}
                            onClick={() => p.modo !== modo && p.cambiarModo(modo)}
                        >
                            {t.modos[modo]}
                        </Button>
                    ))}
                </div>

                <p className="text-center font-medium" role="status">{t.frases[frase]}</p>
                <Mapache animo={animo} className="w-56 sm:w-72" />

                <div role="timer" className="text-7xl font-extrabold tracking-tight tabular-nums sm:text-8xl">
                    {formatoReloj(p.segundos)}
                </div>

                {p.modo === 'trabajo' && (
                    <label className="flex w-full max-w-sm flex-col gap-1.5 text-sm font-medium">
                        {t.tarea}
                        <SelectNativo
                            value={tareaElegida ?? ''}
                            disabled={enCurso}
                            onChange={(e) => p.elegirTarea(e.target.value || null)}
                            className="w-full"
                        >
                            <option value="">{t.sinTarea}</option>
                            {pendientes.map((tarea) => (
                                <option key={tarea._id} value={tarea._id}>{tarea.titulo}</option>
                            ))}
                        </SelectNativo>
                    </label>
                )}

                <div className="flex gap-3">
                    {p.fase === 'corriendo' ? (
                        <Button className="h-11 px-8 text-base" onClick={p.pausar}>{t.pausar}</Button>
                    ) : p.fase === 'pausado' ? (
                        <Button className="h-11 px-8 text-base" onClick={p.continuar}>{t.continuar}</Button>
                    ) : (
                        <Button className="h-11 px-8 text-base" onClick={p.iniciar} disabled={p.iniciando}>
                            {p.iniciando ? t.iniciando : p.modo === 'trabajo' ? t.iniciar : t.iniciarDescanso}
                        </Button>
                    )}
                    {enCurso && (
                        <Button variant="outline" className="h-11 px-5 text-base" onClick={p.cancelar}>
                            {t.cancelar}
                        </Button>
                    )}
                </div>

                {permiso === 'default' && (
                    <Button
                        variant="link"
                        className="text-foreground"
                        onClick={async () => setPermiso(await Notification.requestPermission())}
                    >
                        <Bell /> {t.avisarme}
                    </Button>
                )}
            </section>

            <div className="flex min-w-0 flex-col gap-8">
                <section>
                    <h2 className="text-lg font-bold">{t.ciclo}</h2>
                    <p className="text-sm text-muted-foreground">
                        {p.ciclo % 4 === 0 && p.modo === 'descanso largo'
                            ? t.cicloCompleto
                            : t.progreso(p.ciclo % 4)}
                    </p>
                    <div className="mt-3 flex gap-1" aria-hidden>
                        {[0, 1, 2, 3].map((i) => (
                            <span
                                key={i}
                                className={cn(
                                    'h-3 flex-1 first:rounded-l-sm last:rounded-r-sm',
                                    i < p.ciclo % 4 || p.modo === 'descanso largo' ? 'bg-barra' : 'bg-muted'
                                )}
                            />
                        ))}
                    </div>
                    <p className="mt-3 text-sm">
                        {racha > 0 ? t.racha(racha) : t.sinRacha}
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold">{t.ultimas}</h2>
                    {isError ? (
                        <p className="mt-2 text-sm">{textos.errores.cargarHistorial}</p>
                    ) : !historial ? (
                        <p className="mt-2 text-sm text-muted-foreground">{t.cargando}</p>
                    ) : historial.length === 0 ? (
                        <p className="mt-2 text-sm text-muted-foreground">{t.sinSesiones}</p>
                    ) : (
                        <ul className="mt-2 divide-y">
                            {historial.slice(0, 6).map((sesion) => (
                                <li key={sesion._id} className="flex items-baseline justify-between gap-3 py-2 text-sm">
                                    <span className="min-w-0">
                                        <span className="block font-medium">
                                            {t.sesion(t.modos[sesion.type], sesion.duracion_minutos)}
                                        </span>
                                        {sesion.tareas_id && titulos.has(sesion.tareas_id) && (
                                            <span className="block truncate text-muted-foreground">
                                                {titulos.get(sesion.tareas_id)}
                                            </span>
                                        )}
                                    </span>
                                    <span className="shrink-0 text-muted-foreground">{t.estatus[sesion.estatus]}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </div>
    );
}
