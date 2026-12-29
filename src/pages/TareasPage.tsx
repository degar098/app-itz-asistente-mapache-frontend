import { useGetTareas, useCrearTarea, useActualizarTarea, useEliminarTarea } from '@/api/TareaApi';
import TareaForm, { type TareaFormData } from '@/forms/tarea-form/TareaForm';
import LoadingButton from '@/components/LoadingButton';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function TareasPage() {
    const { data: tareas, isLoading, isError } = useGetTareas();
    const { mutate: crearTarea, isPending: creando } = useCrearTarea();
    const { mutate: actualizarTarea } = useActualizarTarea();
    const { mutate: eliminarTarea } = useEliminarTarea();

    if (isLoading) return <LoadingButton />;
    if (isError) return <span>Error al cargar las tareas</span>;

    function handleCrear(data: TareaFormData) {
    crearTarea({
        titulo: data.titulo,
        imageFile: data.imageFile
    });
}

    function handleToggle(id: string, estatusActual: string) {
        const nuevoEstatus = estatusActual === 'pendiente' ? 'completado' : 'pendiente';
        actualizarTarea({ id, datos: { estatus: nuevoEstatus } });
    }

    return (
        <div className="flex flex-col gap-6 w-full px-6">
            <h2 className="text-2xl font-bold text-blue-600">Mis Tareas</h2>

            <TareaForm onSave={handleCrear} isLoading={creando} />

            <div className="flex flex-col gap-3">
                {tareas?.length === 0 && (
                    <p className="text-gray-400 text-center">¡No tienes tareas pendientes!</p>
                )}
                {tareas?.map((tarea) => (
                    <Card key={tarea._id}>
                        <CardContent className="flex items-center justify-between gap-4 p-4">
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={tarea.estatus === 'completado'}
                                    onChange={() => handleToggle(tarea._id, tarea.estatus)}
                                    className="w-5 h-5 accent-blue-500 cursor-pointer"
                                />

                                {tarea.imageUrl && (
                                        <img
                                            src={tarea.imageUrl}
                                            alt={tarea.titulo}
                                            className="h-16 w-16 rounded-md object-cover"
                                        />
                )}

                            <span
                                className={
                                    tarea.estatus === 'completado'
                                        ? 'line-through text-gray-400'
                                        : 'font-medium'
                                }
                            >
                                {tarea.titulo}
                            </span>
                            </div>

                            <Button
                                variant="ghost"
                                className="text-red-400 hover:text-red-600 hover:bg-red-50"
                                onClick={() => eliminarTarea(tarea._id)}
                            >
                                Eliminar
                            </Button>
                    </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
