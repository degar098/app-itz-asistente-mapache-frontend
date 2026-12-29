import { useState } from 'react';
import { Bell } from 'lucide-react';
import { useHistorialSesiones } from '@/api/SesionApi';
import { useGetTareas } from '@/api/TareaApi';
import type { EstatusSesion, TipoSesion } from '@/api/types';
import Mapache from '@/components/mapache/Mapache';
import SelectNativo from '@/components/SelectNativo';
import { Button } from '@/components/ui/button';
import { DURACIONES, formatoReloj, usePomodoro, type Fase } from '@/context/PomodoroContext';
import { permisoNotificaciones } from '@/lib/avisos';
import { calcularRacha, pomodorosTerminados } from '@/lib/estadisticas';
import type { Animo } from '@/lib/mapacheSprite';
import { cn } from '@/lib/utils';

const NOMBRES: Record<TipoSesion, string> = {
    'trabajo': 'Trabajo',
    'descanso corto': 'Descanso corto',
    'descanso largo': 'Descanso largo'
};

const ESCENAS: Record<TipoSesion, string> = {
    'trabajo': 'bg-escena-trabajo',
    'descanso corto': 'bg-escena-corto',
    'descanso largo': 'bg-escena-largo'
};

const ESTATUS: Record<EstatusSesion, string> = {
    activo: 'En curso',
    pausado: 'En pausa',
    completado: 'Completada',
    cancelado: 'Cancelada'
};

function estadoDelMapache(fase: Fase, modo: TipoSesion, rachaRota: boolean): { animo: Animo; frase: string } {
    if (fase === 'corriendo')
        return modo === 'trabajo'
            ? { animo: 'concentrado', frase: 'Shhh… estamos leyendo.' }
            : { animo: 'dormido', frase: 'Descansa. Yo te despierto.' };
    if (fase === 'pausado') return { animo: 'pausado', frase: 'Te cuido el tomate. ¿Seguimos?' };
    if (fase === 'terminado')
        return modo === 'trabajo'
            ? { animo: 'normal', frase: 'Listo el descanso. ¿Va otro?' }
            : { animo: 'feliz', frase: '¡Bien hecho! Te toca descansar.' };
    if (modo !== 'trabajo') return { animo: 'normal', frase: '¿Un respiro?' };
    if (rachaRota) return { animo: 'triste', frase: 'Se nos fue la racha. ¿Empezamos otra?' };
    return { animo: 'normal', frase: '¿En qué trabajamos hoy?' };
}

export default function PomodoroPage() {
    const p = usePomodoro();
    const { data: historial, isError } = useHistorialSesiones();
    const { data: tareas } = useGetTareas();
    const [permiso, setPermiso] = useState<string>(permisoNotificaciones);

    const enCurso = p.fase === 'corriendo' || p.fase === 'pausado';
    const pendientes = tareas?.filter((t) => t.estatus === 'pendiente' || t._id === p.tareaId) ?? [];
    const tareaElegida = pendientes.some((t) => t._id === p.tareaId) ? p.tareaId : null;
    const racha = calcularRacha(historial ?? []);
    const rachaRota = racha === 0 && pomodorosTerminados(historial ?? []).length > 0;
    const { animo, frase } = estadoDelMapache(p.fase, p.modo, rachaRota);
    const titulos = new Map(tareas?.map((t) => [t._id, t.titulo]));

    return (
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr]">
            <section
                aria-labelledby="titulo-pomodoro"
                className={cn('flex min-w-0 flex-col items-center gap-5 rounded-lg px-4 py-6 transition-colors duration-500 sm:px-8', ESCENAS[p.modo])}
            >
                <h1 id="titulo-pomodoro" className="sr-only">Temporizador Pomodoro</h1>

                <div className="flex flex-wrap justify-center gap-1" role="group" aria-label="Tipo de sesión">
                    {(Object.keys(DURACIONES) as TipoSesion[]).map((modo) => (
                        <Button
                            key={modo}
                            variant={p.modo === modo ? 'default' : 'ghost'}
                            aria-pressed={p.modo === modo}
                            disabled={enCurso && p.modo !== modo}
                            onClick={() => p.modo !== modo && p.cambiarModo(modo)}
                        >
                            {NOMBRES[modo]}
                        </Button>
                    ))}
                </div>

                <p className="text-center font-medium" role="status">{frase}</p>
                <Mapache animo={animo} className="w-56 sm:w-72" />

                <div role="timer" className="text-7xl font-extrabold tracking-tight tabular-nums sm:text-8xl">
                    {formatoReloj(p.segundos)}
                </div>

                {p.modo === 'trabajo' && (
                    <label className="flex w-full max-w-sm flex-col gap-1.5 text-sm font-medium">
                        Tarea
                        <SelectNativo
                            value={tareaElegida ?? ''}
                            disabled={enCurso}
                            onChange={(e) => p.elegirTarea(e.target.value || null)}
                            className="w-full"
                        >
                            <option value="">Sin tarea</option>
                            {pendientes.map((t) => (
                                <option key={t._id} value={t._id}>{t.titulo}</option>
                            ))}
                        </SelectNativo>
                    </label>
                )}

                <div className="flex gap-3">
                    {p.fase === 'corriendo' ? (
                        <Button className="h-11 px-8 text-base" onClick={p.pausar}>Pausar</Button>
                    ) : p.fase === 'pausado' ? (
                        <Button className="h-11 px-8 text-base" onClick={p.continuar}>Continuar</Button>
                    ) : (
                        <Button className="h-11 px-8 text-base" onClick={p.iniciar} disabled={p.iniciando}>
                            {p.iniciando ? 'Iniciando…' : p.modo === 'trabajo' ? 'Iniciar' : 'Iniciar descanso'}
                        </Button>
                    )}
                    {enCurso && (
                        <Button variant="outline" className="h-11 px-5 text-base" onClick={p.cancelar}>
                            Cancelar
                        </Button>
                    )}
                </div>

                {permiso === 'default' && (
                    <Button
                        variant="link"
                        className="text-foreground"
                        onClick={async () => setPermiso(await Notification.requestPermission())}
                    >
                        <Bell /> Avisarme cuando termine
                    </Button>
                )}
            </section>

            <div className="flex min-w-0 flex-col gap-8">
                <section>
                    <h2 className="text-lg font-bold">Ciclo actual</h2>
                    <p className="text-sm text-muted-foreground">
                        {p.ciclo % 4 === 0 && p.modo === 'descanso largo'
                            ? 'Cuatro de cuatro: toca el descanso largo.'
                            : `${p.ciclo % 4} de 4 pomodoros para el descanso largo.`}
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
                        {racha > 0
                            ? `Llevas ${racha} ${racha === 1 ? 'día' : 'días seguidos'} estudiando.`
                            : 'Termina un pomodoro para empezar tu racha.'}
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold">Últimas sesiones</h2>
                    {isError ? (
                        <p className="mt-2 text-sm">No se pudo cargar el historial. Recarga la página para intentarlo de nuevo.</p>
                    ) : !historial ? (
                        <p className="mt-2 text-sm text-muted-foreground">Cargando…</p>
                    ) : historial.length === 0 ? (
                        <p className="mt-2 text-sm text-muted-foreground">Aquí aparecerán tus sesiones.</p>
                    ) : (
                        <ul className="mt-2 divide-y">
                            {historial.slice(0, 6).map((sesion) => (
                                <li key={sesion._id} className="flex items-baseline justify-between gap-3 py-2 text-sm">
                                    <span className="min-w-0">
                                        <span className="block font-medium">
                                            {NOMBRES[sesion.type]}, {sesion.duracion_minutos} min
                                        </span>
                                        {sesion.tareas_id && titulos.has(sesion.tareas_id) && (
                                            <span className="block truncate text-muted-foreground">
                                                {titulos.get(sesion.tareas_id)}
                                            </span>
                                        )}
                                    </span>
                                    <span className="shrink-0 text-muted-foreground">{ESTATUS[sesion.estatus]}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </div>
    );
}
