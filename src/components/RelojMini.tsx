import { Link, useLocation } from 'react-router';
import { useIdioma } from '@/i18n/IdiomaContext';
import { formatoReloj, usePomodoro } from '@/context/PomodoroContext';

export default function RelojMini() {
    const { t } = useIdioma();
    const { fase, segundos } = usePomodoro();
    const { pathname } = useLocation();

    if (pathname === '/pomodoro' || (fase !== 'corriendo' && fase !== 'pausado')) return null;

    return (
        <Link
            to="/pomodoro"
            className="rounded-md bg-primary px-2.5 py-1.5 text-sm font-bold tabular-nums text-primary-foreground"
            aria-label={t.pomodoro.quedan(formatoReloj(segundos))}
        >
            {formatoReloj(segundos)}
            {fase === 'pausado' && ` ${t.pomodoro.enPausa}`}
        </Link>
    );
}
