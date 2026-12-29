import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowDown, ArrowUp, GripVertical, Timer, Trash2 } from 'lucide-react';
import {
    useGetTareas,
    useCrearTarea,
    useActualizarTarea,
    useEliminarTarea,
    useOrdenarTareas
} from '@/api/TareaApi';
import { useGetCategorias } from '@/api/CategoriaApi';
import { useHistorialSesiones } from '@/api/SesionApi';
import type { Tarea } from '@/api/types';
import TareaForm, { type TareaFormData } from '@/forms/tarea-form/TareaForm';
import Categorias from '@/components/Categorias';
import Mapache from '@/components/mapache/Mapache';
import SelectNativo from '@/components/SelectNativo';
import { Button } from '@/components/ui/button';
import { usePomodoro } from '@/context/PomodoroContext';
import { useIdioma } from '@/i18n/IdiomaContext';
import { pomodorosPorTarea } from '@/lib/estadisticas';
import { cn } from '@/lib/utils';

export default function TareasPage() {
    const { data: tareas, isLoading, isError, refetch } = useGetTareas();
    const { data: categorias = [] } = useGetCategorias();
    const { data: sesiones } = useHistorialSesiones();
    const { mutate: crearTarea, isPending: creando } = useCrearTarea();
    const { mutate: actualizarTarea } = useActualizarTarea();
    const { mutate: eliminarTarea } = useEliminarTarea();
    const { mutate: ordenarTareas } = useOrdenarTareas();
    const { fase, elegirTarea, cambiarModo } = usePomodoro();
    const { t: textos } = useIdioma();
    const t = textos.tareas;
    const navigate = useNavigate();

    const [filtro, setFiltro] = useState<string | null>(null);
    const [arrastrada, setArrastrada] = useState<string | null>(null);
    const [destino, setDestino] = useState<string | null>(null);

    const visibles = tareas?.filter((tarea) => !filtro || tarea.categorias_id === filtro) ?? [];
    const pendientes = visibles.filter((tarea) => tarea.estatus === 'pendiente');
    const terminadas = visibles.filter((tarea) => tarea.estatus === 'completado');
    const conteo = pomodorosPorTarea(sesiones ?? []);
    const temporizadorLibre = fase === 'inactivo' || fase === 'terminado';

    function handleCrear(data: TareaFormData, alGuardar: () => void) {
        crearTarea(
            {
                titulo: data.titulo,
                categorias_id: data.categorias_id || undefined,
                imageFile: data.imageFile
            },
            { onSuccess: alGuardar }
        );
    }

    // posicion es dentro de las pendientes; las terminadas siempre van después
    function mover(id: string, posicion: number) {
        const ids = pendientes.map((tarea) => tarea._id);
        const actual = ids.indexOf(id);
        if (posicion < 0 || posicion >= ids.length || posicion === actual) return;
        ids.splice(actual, 1);
        ids.splice(posicion, 0, id);
        ordenarTareas([...ids, ...terminadas.map((tarea) => tarea._id)]);
    }

    function soltar(sobreId: string) {
        if (arrastrada) mover(arrastrada, pendientes.findIndex((tarea) => tarea._id === sobreId));
        setArrastrada(null);
        setDestino(null);
    }

    function enfocar(tarea: Tarea) {
        cambiarModo('trabajo');
        elegirTarea(tarea._id);
        navigate('/pomodoro');
    }

    function fila(tarea: Tarea, posicion: number) {
        const lista = tarea.estatus === 'completado';
        const ordenable = !lista && !filtro && pendientes.length > 1;
        const pomodoros = conteo.get(tarea._id) ?? 0;

        return (
            <li
                key={tarea._id}
                draggable={ordenable}
                onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/plain', tarea._id);
                    setArrastrada(tarea._id);
                }}
                onDragOver={(e) => {
                    if (!arrastrada || lista) return;
                    e.preventDefault();
                    if (destino !== tarea._id) setDestino(tarea._id);
                }}
                onDrop={(e) => {
                    e.preventDefault();
                    if (!lista) soltar(tarea._id);
                }}
                onDragEnd={() => {
                    setArrastrada(null);
                    setDestino(null);
                }}
                className={cn(
                    'flex flex-wrap items-center gap-x-3 gap-y-2 bg-card px-3 py-3 sm:flex-nowrap',
                    arrastrada === tarea._id && 'opacity-40',
                    destino === tarea._id && arrastrada !== tarea._id && 'bg-secondary'
                )}
            >
                {ordenable && (
                    <GripVertical className="size-4 shrink-0 cursor-grab text-muted-foreground max-sm:hidden" aria-hidden />
                )}
                <input
                    type="checkbox"
                    checked={lista}
                    aria-label={lista ? t.reabrir(tarea.titulo) : t.completar(tarea.titulo)}
                    onChange={() =>
                        actualizarTarea({ id: tarea._id, datos: { estatus: lista ? 'pendiente' : 'completado' } })
                    }
                    className="size-5 shrink-0 cursor-pointer accent-primary"
                />
                {tarea.imageUrl && (
                    <img src={tarea.imageUrl} alt="" className="size-12 shrink-0 rounded-md object-cover" />
                )}
                <span className="min-w-0 flex-1 basis-40">
                    <span className={cn('block font-medium wrap-anywhere', lista && 'text-muted-foreground line-through')}>
                        {tarea.titulo}
                    </span>
                    {pomodoros > 0 && (
                        <span className="text-sm text-muted-foreground">
                            {t.pomodoros(pomodoros)}
                        </span>
                    )}
                </span>
                <span className="flex items-center gap-1 max-sm:w-full max-sm:pl-8">
                    <span
                        className="size-2.5 shrink-0 rounded-[2px]"
                        style={{ background: categorias.find((c) => c._id === tarea.categorias_id)?.color ?? 'transparent' }}
                    />
                    <SelectNativo
                        aria-label={t.categoriaDe(tarea.titulo)}
                        value={tarea.categorias_id ?? ''}
                        onChange={(e) =>
                            actualizarTarea({ id: tarea._id, datos: { categorias_id: e.target.value || null } })
                        }
                        className="h-8 w-32 border-transparent bg-transparent text-muted-foreground max-sm:mr-auto"
                    >
                        <option value="">{textos.categorias.ninguna}</option>
                        {categorias.map((c) => (
                            <option key={c._id} value={c._id}>{c.nombre}</option>
                        ))}
                    </SelectNativo>
                    {ordenable && (
                        <>
                            <Button variant="ghost" size="icon-sm" aria-label={t.subir(tarea.titulo)}
                                disabled={posicion === 0} onClick={() => mover(tarea._id, posicion - 1)}>
                                <ArrowUp />
                            </Button>
                            <Button variant="ghost" size="icon-sm" aria-label={t.bajar(tarea.titulo)}
                                disabled={posicion === pendientes.length - 1} onClick={() => mover(tarea._id, posicion + 1)}>
                                <ArrowDown />
                            </Button>
                        </>
                    )}
                    {!lista && (
                        <Button variant="ghost" size="icon-sm" disabled={!temporizadorLibre}
                            aria-label={t.enfocarEn(tarea.titulo)} title={t.enfocar}
                            onClick={() => enfocar(tarea)}>
                            <Timer />
                        </Button>
                    )}
                    <Button variant="ghost" size="icon-sm" aria-label={t.eliminarTarea(tarea.titulo)} title={t.eliminar}
                        onClick={() => eliminarTarea(tarea._id)}>
                        <Trash2 />
                    </Button>
                </span>
            </li>
        );
    }

    return (
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
            <h1 className="text-3xl font-bold tracking-tight">{t.titulo}</h1>

            <TareaForm categorias={categorias} onSave={handleCrear} isLoading={creando} />
            <Categorias categorias={categorias} filtro={filtro} onFiltrar={setFiltro} />

            {isLoading ? (
                <p role="status" className="text-muted-foreground">{t.cargando}</p>
            ) : isError ? (
                <div>
                    <p>{textos.errores.cargarTareas}</p>
                    <Button variant="outline" className="mt-3" onClick={() => refetch()}>{t.reintentar}</Button>
                </div>
            ) : (
                <>
                    {pendientes.length === 0 ? (
                        <div className="flex flex-col items-center gap-3 py-6 text-center">
                            <Mapache animo={terminadas.length ? 'feliz' : 'normal'} className="w-36" />
                            <p>{terminadas.length ? t.todoListo : t.vacio}</p>
                        </div>
                    ) : (
                        <ul className="divide-y overflow-hidden rounded-lg ring-1 ring-border">{pendientes.map(fila)}</ul>
                    )}
                    {terminadas.length > 0 && (
                        <section>
                            <h2 className="mb-2 font-bold">{t.terminadas}</h2>
                            <ul className="divide-y overflow-hidden rounded-lg ring-1 ring-border">{terminadas.map(fila)}</ul>
                        </section>
                    )}
                </>
            )}
        </div>
    );
}
