import { useState, useEffect, useRef } from 'react';
import { useIniciarSesion, useActualizarSesion, useHistorialSesiones } from '../api/SesionApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import LoadingButton from '@/components/LoadingButton';

type ModoPomodoro = 'trabajo' | 'descanso corto' | 'descanso largo';

const DURACIONES: Record<ModoPomodoro, number> = {
    'trabajo': 25,
    'descanso corto': 5,
    'descanso largo': 15
};

const COLORES: Record<ModoPomodoro, string> = {
    'trabajo': 'bg-blue-50 border-blue-500',
    'descanso corto': 'bg-green-50 border-green-500',
    'descanso largo': 'bg-purple-50 border-purple-500'
};

export default function PomodoroPage() {
    const [modo, setModo] = useState<ModoPomodoro>('trabajo');
    const [segundosRestantes, setSegundosRestantes] = useState(DURACIONES['trabajo'] * 60);
    const [corriendo, setCorriendo] = useState(false);
    const [sesionActivaId, setSesionActivaId] = useState<string | null>(null);

    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const { mutate: iniciarSesion, isPending: iniciando } = useIniciarSesion();
    const { mutate: actualizarSesion } = useActualizarSesion();
    const { data: historial, isLoading: cargandoHistorial } = useHistorialSesiones();

    // Limpiar intervalo al desmontar
    useEffect(() => {
        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, []);

    // Cuenta regresiva
    useEffect(() => {
        if (corriendo) {
            intervalRef.current = setInterval(() => {
                setSegundosRestantes((prev) => {
                    if (prev <= 1) {
                        clearInterval(intervalRef.current!);
                        setCorriendo(false);
                        if (sesionActivaId) {
                            actualizarSesion({ id: sesionActivaId, estatus: 'completado' });
                            setSesionActivaId(null);
                        }
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            if (intervalRef.current) clearInterval(intervalRef.current);
        }
        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, [corriendo]);

    function handleCambiarModo(nuevoModo: ModoPomodoro) {
        if (corriendo) handleCancelar();
        setModo(nuevoModo);
        setSegundosRestantes(DURACIONES[nuevoModo] * 60);
    }

    function handleIniciar() {
        iniciarSesion(
            { type: modo, duracion_minutos: DURACIONES[modo] },
            {
                onSuccess: (sesion) => {
                    setSesionActivaId(sesion._id);
                    setCorriendo(true);
                }
            }
        );
    }

    function handlePausar() {
        setCorriendo(false);
        if (sesionActivaId) {
            actualizarSesion({ id: sesionActivaId, estatus: 'pausado' });
        }
    }

    function handleCancelar() {
        setCorriendo(false);
        if (sesionActivaId) {
            actualizarSesion({ id: sesionActivaId, estatus: 'cancelado' });
            setSesionActivaId(null);
        }
        setSegundosRestantes(DURACIONES[modo] * 60);
    }

    const minutos = Math.floor(segundosRestantes / 60).toString().padStart(2, '0');
    const segundos = (segundosRestantes % 60).toString().padStart(2, '0');

    return (
        <div className="flex flex-col gap-6 w-full px-6">
            <h2 className="text-2xl font-bold text-blue-600">Temporizador Pomodoro</h2>

            {/* Selector de modo */}
            <div className="flex gap-2">
                {(Object.keys(DURACIONES) as ModoPomodoro[]).map((m) => (
                    <Button
                        key={m}
                        variant={modo === m ? 'default' : 'outline'}
                        className={modo === m ? 'bg-blue-500 text-white' : ''}
                        onClick={() => handleCambiarModo(m)}
                    >
                        {m.charAt(0).toUpperCase() + m.slice(1)}
                    </Button>
                ))}
            </div>

            {/* Temporizador */}
            <Card className={`border-2 ${COLORES[modo]}`}>
                <CardContent className="flex flex-col items-center gap-6 py-10">
                    <span className="text-8xl font-bold tracking-tight text-gray-800">
                        {minutos}:{segundos}
                    </span>
                    <div className="flex gap-3">
                        {!corriendo ? (
                            <Button
                                className="bg-blue-500 text-white px-8"
                                onClick={handleIniciar}
                                disabled={iniciando}
                            >
                                {iniciando ? 'Iniciando...' : 'Iniciar'}
                            </Button>
                        ) : (
                            <Button
                                variant="outline"
                                className="px-8"
                                onClick={handlePausar}
                            >
                                Pausar
                            </Button>
                        )}
                        <Button
                            variant="outline"
                            className="text-red-400 hover:text-red-600 hover:bg-red-50"
                            onClick={handleCancelar}
                            disabled={!sesionActivaId && !corriendo}
                        >
                            Cancelar
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Historial */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Historial de sesiones</CardTitle>
                </CardHeader>
                <CardContent>
                    {cargandoHistorial ? (
                        <LoadingButton />
                    ) : historial?.length === 0 ? (
                        <p className="text-gray-400 text-center">Sin sesiones registradas</p>
                    ) : (
                        <div className="flex flex-col gap-2">
                            {historial?.slice(0, 5).map((sesion) => (
                                <div key={sesion._id}
                                    className="flex justify-between items-center text-sm border-b pb-2">
                                    <span className="font-medium capitalize">{sesion.type}</span>
                                    <span className="text-gray-500">{sesion.duracion_minutos} min</span>
                                    <span className={`text-xs font-semibold px-2 py-1 rounded-full
                                        ${sesion.estatus === 'completado' ? 'bg-green-100 text-green-600' :
                                        sesion.estatus === 'cancelado' ? 'bg-red-100 text-red-400' :
                                        sesion.estatus === 'pausado' ? 'bg-yellow-100 text-yellow-600' :
                                        'bg-blue-100 text-blue-500'}`}>
                                        {sesion.estatus}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
