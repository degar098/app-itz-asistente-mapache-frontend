import { useNavigate } from 'react-router';
import { useSesion } from '@/auth/SesionContext';
import { Button } from '@/components/ui/button';
import Biblioteca from '@/components/mapache/Biblioteca';
import Mapache from '@/components/mapache/Mapache';
import type { Animo } from '@/lib/mapacheSprite';
import { cn } from '@/lib/utils';

const PASOS: { animo: Animo; fondo: string; titulo: string; texto: string }[] = [
    {
        animo: 'normal',
        fondo: 'bg-secondary',
        titulo: 'Escoge una tarea',
        texto: 'Una sola. Las demás te esperan en la lista.'
    },
    {
        animo: 'concentrado',
        fondo: 'bg-escena-trabajo',
        titulo: 'Trabaja 25 minutos',
        texto: 'El mapache lee contigo y no levanta la vista del libro.'
    },
    {
        animo: 'dormido',
        fondo: 'bg-escena-corto',
        titulo: 'Descansa 5',
        texto: 'Si él puede soltar el libro, tú también.'
    },
    {
        animo: 'feliz',
        fondo: 'bg-escena-largo',
        titulo: 'Cada cuatro, descansa 15',
        texto: 'La aplicación lleva la cuenta y te avisa.'
    }
];

export default function HomePage() {
    const { isAuthenticated, isLoading, login, entrarDemo } = useSesion();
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
                        Estudia acompañado de un mapache muy aplicado
                    </h1>
                    <p className="max-w-prose text-lg text-muted-foreground">
                        Anota tus tareas, trabaja en bloques de 25 minutos y mira cómo crece tu racha.
                        El mapache reacciona a lo que haces.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        {isAuthenticated ? (
                            <Button className="h-11 px-5 text-base" onClick={() => navigate('/tareas')}>
                                Ir a mis tareas
                            </Button>
                        ) : (
                            <>
                                <Button className="h-11 px-5 text-base" onClick={probarDemo}>
                                    Probar demo
                                </Button>
                                <Button
                                    variant="outline"
                                    className="h-11 px-5 text-base"
                                    onClick={login}
                                    disabled={isLoading}
                                >
                                    Iniciar sesión
                                </Button>
                            </>
                        )}
                    </div>
                    {!isAuthenticated && (
                        <p className="text-sm text-muted-foreground">La demo no necesita cuenta.</p>
                    )}
                </div>
                <Biblioteca className="w-full rounded-lg" />
            </section>

            <section>
                <h2 className="text-3xl font-bold tracking-tight text-balance">
                    Cómo funciona la técnica Pomodoro
                </h2>
                <ol className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                    {PASOS.map(({ animo, fondo, titulo, texto }, i) => (
                        <li key={animo}>
                            <div className={cn('flex justify-center overflow-hidden rounded-lg px-4 pt-5', fondo)}>
                                <Mapache animo={animo} className="w-40" />
                            </div>
                            <h3 className="mt-3 font-bold">{i + 1}. {titulo}</h3>
                            <p className="text-muted-foreground">{texto}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
                <Mapache animo="triste" className="w-32 shrink-0" />
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Vuelve mañana, que se pone triste</h2>
                    <p className="mt-1 max-w-prose text-muted-foreground">
                        Cada día con al menos un pomodoro suma a tu racha. Si la pierdes, uno solo basta
                        para ponerlo de buenas.
                    </p>
                </div>
            </section>
        </div>
    )
}
