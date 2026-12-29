import type { SesionPomodoro } from '@/api/types';
import type { Textos } from '@/i18n/es';

export type Dia = { fecha: Date; clave: string; minutos: number; pomodoros: number };

// No usar toISOString: da la fecha en UTC, y en México lo de las 6 pm en adelante caería en mañana
export function claveDia(fecha: Date) {
    const dos = (n: number) => String(n).padStart(2, '0');
    return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`;
}

function restarDias(fecha: Date, dias: number) {
    return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate() - dias);
}

export const pomodorosTerminados = (sesiones: SesionPomodoro[]) =>
    sesiones.filter((s) => s.type === 'trabajo' && s.estatus === 'completado');

export function minutosPorDia(sesiones: SesionPomodoro[], dias: number, hoy = new Date()): Dia[] {
    const lista = Array.from({ length: dias }, (_, i): Dia => {
        const fecha = restarDias(hoy, dias - 1 - i);
        return { fecha, clave: claveDia(fecha), minutos: 0, pomodoros: 0 };
    });
    const porClave = new Map(lista.map((d) => [d.clave, d]));
    for (const s of pomodorosTerminados(sesiones)) {
        const dia = porClave.get(claveDia(new Date(s.inicia)));
        if (dia) {
            dia.minutos += s.duracion_minutos;
            dia.pomodoros++;
        }
    }
    return lista;
}

// Si hoy todavía no hay pomodoros se cuenta desde ayer, para no marcar 0 cada mañana.
export function calcularRacha(sesiones: SesionPomodoro[], hoy = new Date()) {
    const dias = new Set(pomodorosTerminados(sesiones).map((s) => claveDia(new Date(s.inicia))));
    let atras = dias.has(claveDia(hoy)) ? 0 : 1;
    let racha = 0;
    while (dias.has(claveDia(restarDias(hoy, atras)))) {
        racha++;
        atras++;
    }
    return racha;
}

export function pomodorosPorTarea(sesiones: SesionPomodoro[]) {
    const conteo = new Map<string, number>();
    for (const s of pomodorosTerminados(sesiones)) {
        if (s.tareas_id) conteo.set(s.tareas_id, (conteo.get(s.tareas_id) ?? 0) + 1);
    }
    return conteo;
}

export function formatoMinutos(minutos: number, { horas, minutos: min, espacio }: Textos['estadisticas']) {
    const h = Math.floor(minutos / 60);
    const resto = minutos % 60;
    const partes = [];
    if (h) partes.push(h + espacio + horas);
    if (resto || !h) partes.push(resto + espacio + min);
    return partes.join(espacio);
}
