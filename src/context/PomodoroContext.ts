import { createContext, useContext } from 'react';
import type { TipoSesion } from '@/api/types';

export const DURACIONES: Record<TipoSesion, number> = {
    'trabajo': 25,
    'descanso corto': 5,
    'descanso largo': 15
};

export type Fase = 'inactivo' | 'corriendo' | 'pausado' | 'terminado';

export type Pomodoro = {
    modo: TipoSesion;
    fase: Fase;
    segundos: number;
    tareaId: string | null;
    // Cuántos van. Se reinicia después del descanso largo
    ciclo: number;
    iniciando: boolean;
    iniciar: () => void;
    pausar: () => void;
    continuar: () => void;
    cancelar: () => void;
    cambiarModo: (modo: TipoSesion) => void;
    elegirTarea: (id: string | null) => void;
};

export const PomodoroContext = createContext<Pomodoro | undefined>(undefined);

export function usePomodoro() {
    const pomodoro = useContext(PomodoroContext);
    if (!pomodoro) throw new Error('usePomodoro debe usarse dentro de PomodoroProvider');
    return pomodoro;
}

export function formatoReloj(segundos: number) {
    const dos = (n: number) => String(n).padStart(2, '0');
    return `${dos(Math.floor(segundos / 60))}:${dos(segundos % 60)}`;
}
