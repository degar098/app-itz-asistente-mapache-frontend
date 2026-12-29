import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useActualizarSesion, useIniciarSesion } from '@/api/SesionApi';
import type { TipoSesion } from '@/api/types';
import { useIdioma } from '@/i18n/IdiomaContext';
import { notificar, prepararSonido, sonar } from '@/lib/avisos';
import { DURACIONES, formatoReloj, PomodoroContext, type Fase } from './PomodoroContext';

/*
 * El temporizador vive aquí y no en PomodoroPage para que siga corriendo al cambiar de página.
 * No resta segundos: guarda la hora en que termina (finEn) y lo que falta sale de comparar con
 * el reloj. Así da igual si la pestaña se durmió o se recargó a la mitad.
 */
type Estado = {
    modo: TipoSesion;
    fase: Fase;
    // En segundos. Solo cuenta si no está corriendo
    restante: number;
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

// setInterval en una pestaña oculta puede bajar a una vez por minuto, y el aviso llegaría tarde.
// Dentro de un worker no lo frenan.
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
    const { t } = useIdioma();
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
            // sin localStorage el tiempo se pierde al recargar, lo demás funciona
        }
    }, [claveLocal, estado]);

    const terminar = useCallback(() => {
        // El worker alcanza a avisar más de una vez antes de que React lo detenga
        if (!sesionId || terminada.current === sesionId) return;
        terminada.current = sesionId;

        actualizarSesion({ id: sesionId, estatus: 'completado' });
        sonar();
        if (modo === 'trabajo') notificar(t.avisos.trabajoTitulo, t.avisos.trabajoTexto);
        else notificar(t.avisos.descansoTitulo, t.avisos.descansoTexto);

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
    }, [sesionId, modo, actualizarSesion, t]);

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

    // La misma sesión pasa de pausado a activo, no se crea otra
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
