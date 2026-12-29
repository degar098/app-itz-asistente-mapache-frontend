import { useNavigate } from 'react-router';
import { useSesion } from '@/auth/SesionContext';
import { Button } from '@/components/ui/button';
import Biblioteca from '@/components/mapache/Biblioteca';
import Mapache from '@/components/mapache/Mapache';
import { useIdioma } from '@/i18n/IdiomaContext';
import type { Animo } from '@/lib/mapacheSprite';
import { cn } from '@/lib/utils';

// Los textos de cada paso están en i18n, en este mismo orden
const PASOS: { animo: Animo; fondo: string }[] = [
    { animo: 'normal', fondo: 'bg-secondary' },
    { animo: 'concentrado', fondo: 'bg-escena-trabajo' },
    { animo: 'dormido', fondo: 'bg-escena-corto' },
    { animo: 'feliz', fondo: 'bg-escena-largo' }
];

export default function HomePage() {
    const { isAuthenticated, isLoading, login, entrarDemo } = useSesion();
    const { t } = useIdioma();
    const navigate = useNavigate();

    function probarDemo() {
        entrarDemo();
        navigate('/pomodoro');
    }

    return (
        <div className="flex flex-col gap-16">
            <section className="grid items-center gap-8 lg:grid-cols-[5fr_6fr]">
                <div className="flex flex-col items-start gap-5">
                    <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
                        {t.inicio.titulo}
                    </h1>
                    <p className="max-w-prose text-lg text-muted-foreground">
                        {t.inicio.texto}
                    </p>
                    <div className="flex flex-wrap gap-3">
                        {isAuthenticated ? (
                            <Button className="h-11 px-5 text-base" onClick={() => navigate('/tareas')}>
                                {t.inicio.irATareas}
                            </Button>
                        ) : (
                            <>
                                <Button className="h-11 px-5 text-base" onClick={probarDemo}>
                                    {t.inicio.probarDemo}
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-11 px-5 text-base"
                                    onClick={login}
                                    disabled={isLoading}
                                >
                                    {t.nav.iniciarSesion}
                                </Button>
                            </>
                        )}
                    </div>
                    {!isAuthenticated && (
                        <p className="text-sm text-muted-foreground">{t.inicio.sinCuenta}</p>
                    )}
                </div>
                <Biblioteca className="w-full rounded-lg" />
            </section>

            <section>
                <h2 className="text-3xl font-bold tracking-tight text-balance">
                    {t.inicio.comoFunciona}
                </h2>
                <ol className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                    {PASOS.map(({ animo, fondo }, i) => (
                        <li key={animo}>
                            <div className={cn('flex justify-center overflow-hidden rounded-lg px-4 pt-5', fondo)}>
                                <Mapache animo={animo} className="w-40" />
                            </div>
                            <h3 className="mt-3 font-bold">{i + 1}. {t.inicio.pasos[i].titulo}</h3>
                            <p className="text-muted-foreground">{t.inicio.pasos[i].texto}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
                <Mapache animo="triste" className="w-32 shrink-0" />
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">{t.inicio.rachaTitulo}</h2>
                    <p className="mt-1 max-w-prose text-muted-foreground">
                        {t.inicio.rachaTexto}
                    </p>
                </div>
            </section>
        </div>
    )
}
