import { Link, useLocation } from 'react-router';
import { formatoReloj, usePomodoro } from '@/context/PomodoroContext';

// Muestra el tiempo restante mientras navegas por otras páginas
export default function RelojMini() {
    const { fase, segundos } = usePomodoro();
    const { pathname } = useLocation();

    if (pathname === '/pomodoro' || (fase !== 'corriendo' && fase !== 'pausado')) return null;

    return (
        <Link
            to="/pomodoro"
            className="rounded-md bg-primary px-2.5 py-1.5 text-sm font-bold tabular-nums text-primary-foreground"
            aria-label={`Pomodoro ${fase}, quedan ${formatoReloj(segundos)}`}
        >
            {formatoReloj(segundos)}
            {fase === 'pausado' && ' en pausa'}
        </Link>
    );
}
