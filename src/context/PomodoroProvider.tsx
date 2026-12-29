import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useActualizarSesion, useIniciarSesion } from '@/api/SesionApi';
import type { TipoSesion } from '@/api/types';
import { notificar, prepararSonido, sonar } from '@/lib/avisos';
import { DURACIONES, formatoReloj, PomodoroContext, type Fase } from './PomodoroContext';

type Estado = {
    modo: TipoSesion;
    fase: Fase;
    // Segundos que faltan cuando no está corriendo
    restante: number;
    // Momento exacto en que termina; así el reloj no se atrasa en segundo plano
    finEn: number | null;
    sesionId: string | null;
    tareaId: string | null;
    ciclo: number;
};

const INICIAL: Estado = {
    modo: 'trabajo',
    fase: 'inactivo',
    restante: DURACIONES['trabajo'] * 60,
    finEn: null,
    sesionId: null,
    tareaId: null,
    ciclo: 0
};

function leer(clave: string): Estado {
    try {
        const guardado = JSON.parse(localStorage.getItem(clave) ?? 'null') as Estado | null;
        return guardado && guardado.modo in DURACIONES ? { ...INICIAL, ...guardado } : INICIAL;
    } catch {
        return INICIAL;
    }
}

// Un worker sigue contando aunque la pestaña esté en segundo plano
function crearReloj(alSonar: () => void) {
    const url = URL.createObjectURL(new Blob(['setInterval(() => postMessage(0), 250)']));
    const worker = new Worker(url);
    worker.onmessage = alSonar;
    return () => {
        worker.terminate();
        URL.revokeObjectURL(url);
    };
}

type Props = { clave: string; children: React.ReactNode };

export default function PomodoroProvider({ clave, children }: Props) {
    const claveLocal = 'mapache-pomodoro:' + clave;
    const [estado, setEstado] = useState(() => leer(claveLocal));
    const [ahora, setAhora] = useState(() => Date.now());
    const terminada = useRef<string | null>(null);

    const { mutate: crearSesion, isPending: iniciando } = useIniciarSesion();
    const { mutate: actualizarSesion } = useActualizarSesion();

    const { fase, modo, finEn, sesionId } = estado;
    const segundos =
        fase === 'corriendo' && finEn
            ? Math.max(0, Math.ceil((finEn - ahora) / 1000))
            : estado.restante;

    useEffect(() => {
        try {
            localStorage.setItem(claveLocal, JSON.stringify(estado));
        } catch {
            // Sin almacenamiento, el tiempo solo se pierde al recargar
        }
    }, [claveLocal, estado]);

    const terminar = useCallback(() => {
        if (!sesionId || terminada.current === sesionId) return;
        terminada.current = sesionId;

        actualizarSesion({ id: sesionId, estatus: 'completado' });
        sonar();
        if (modo === 'trabajo') notificar('¡Pomodoro terminado!', 'El mapache dice que te ganaste un descanso.');
        else notificar('Se acabó el descanso', 'El mapache ya abrió su libro. ¿Seguimos?');

        setEstado((e) => {
            const ciclo = e.modo === 'trabajo' ? e.ciclo + 1 : e.modo === 'descanso largo' ? 0 : e.ciclo;
            const siguiente: TipoSesion =
                e.modo !== 'trabajo' ? 'trabajo' : ciclo % 4 === 0 ? 'descanso largo' : 'descanso corto';
            return {
                ...e,
                fase: 'terminado',
                modo: siguiente,
                restante: DURACIONES[siguiente] * 60,
                finEn: null,
                sesionId: null,
                ciclo
            };
        });
    }, [sesionId, modo, actualizarSesion]);

    useEffect(() => {
        if (fase !== 'corriendo' || !finEn) return;
        return crearReloj(() => {
            if (Date.now() >= finEn) terminar();
            else setAhora(Date.now());
        });
    }, [fase, finEn, terminar]);

    useEffect(() => {
        document.title =
            fase === 'corriendo' ? `${formatoReloj(segundos)} · Asistente Mapache` : 'Asistente Mapache';
    }, [fase, segundos]);

    const iniciar = useCallback(() => {
        prepararSonido();
        crearSesion(
            {
                type: estado.modo,
                duracion_minutos: DURACIONES[estado.modo],
                ...(estado.modo === 'trabajo' && estado.tareaId && { tareas_id: estado.tareaId })
            },
            {
                onSuccess: (sesion) => {
                    const inicio = Date.now();
                    setAhora(inicio);
                    setEstado((e) => ({
                        ...e,
                        fase: 'corriendo',
                        sesionId: sesion._id,
                        finEn: inicio + DURACIONES[e.modo] * 60000
                    }));
                }
            }
        );
    }, [crearSesion, estado.modo, estado.tareaId]);

    const pausar = useCallback(() => {
        if (sesionId) actualizarSesion({ id: sesionId, estatus: 'pausado' });
        setEstado((e) => ({
            ...e,
            fase: 'pausado',
            restante: Math.max(1, Math.ceil(((e.finEn ?? 0) - Date.now()) / 1000)),
            finEn: null
        }));
    }, [actualizarSesion, sesionId]);

    // Retoma la misma sesión en vez de crear otra en el historial
    const continuar = useCallback(() => {
        prepararSonido();
        if (sesionId) actualizarSesion({ id: sesionId, estatus: 'activo' });
        const inicio = Date.now();
        setAhora(inicio);
        setEstado((e) => ({ ...e, fase: 'corriendo', finEn: inicio + e.restante * 1000 }));
    }, [actualizarSesion, sesionId]);

    const cambiarModo = useCallback(
        (nuevo: TipoSesion) => {
            if (sesionId) actualizarSesion({ id: sesionId, estatus: 'cancelado' });
            setEstado((e) => ({
                ...e,
                modo: nuevo,
                fase: 'inactivo',
                restante: DURACIONES[nuevo] * 60,
                finEn: null,
                sesionId: null
            }));
        },
        [actualizarSesion, sesionId]
    );

    const cancelar = useCallback(() => cambiarModo(modo), [cambiarModo, modo]);
    const elegirTarea = useCallback(
        (tareaId: string | null) => setEstado((e) => ({ ...e, tareaId })),
        []
    );

    const valor = useMemo(
        () => ({
            modo,
            fase,
            segundos,
            tareaId: estado.tareaId,
            ciclo: estado.ciclo,
            iniciando,
            iniciar,
            pausar,
            continuar,
            cancelar,
            cambiarModo,
            elegirTarea
        }),
        [modo, fase, segundos, estado.tareaId, estado.ciclo, iniciando, iniciar, pausar, continuar, cancelar, cambiarModo, elegirTarea]
    );

    return <PomodoroContext.Provider value={valor}>{children}</PomodoroContext.Provider>;
}
