import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useSesion } from '@/auth/SesionContext';
import { useApi } from './useApi';
import { useIdioma } from '@/i18n/IdiomaContext';
import type { Tarea, CrearTarea, ActualizarTarea } from './types';

const CLAVE = ['tareas'];

const mostrarError = (err: Error) => {
    toast.error(err.message);
};

export function useGetTareas() {
    const api = useApi();
    const { t } = useIdioma();
    const { isAuthenticated } = useSesion();

    return useQuery({
        queryKey: CLAVE,
        queryFn: () => api<Tarea[]>('/api/task?limite=500', { error: t.errores.cargarTareas }),
        enabled: isAuthenticated
    });
}

export function useCrearTarea() {
    const api = useApi();
    const { t } = useIdioma();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (datos: CrearTarea) => {
            const body = new FormData();
            body.append('titulo', datos.titulo);
            if (datos.categorias_id) body.append('categorias_id', datos.categorias_id);
            if (datos.imageFile) body.append('imageFile', datos.imageFile);
            return api<Tarea>('/api/task', { method: 'POST', body, error: t.errores.crearTarea });
        },
        onError: mostrarError,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: CLAVE })
    });
}

export function useActualizarTarea() {
    const api = useApi();
    const { t } = useIdioma();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, datos }: { id: string; datos: ActualizarTarea }) =>
            api<Tarea>('/api/task/' + id, {
                method: 'PATCH',
                body: datos,
                error: t.errores.actualizarTarea
            }),
        // Optimista: si espera al servidor, la casilla tarda en marcarse
        onMutate: async ({ id, datos }) => {
            await queryClient.cancelQueries({ queryKey: CLAVE });
            const anteriores = queryClient.getQueryData<Tarea[]>(CLAVE);
            queryClient.setQueryData<Tarea[]>(CLAVE, (tareas) =>
                tareas?.map((tarea) => (tarea._id === id ? { ...tarea, ...datos } : tarea))
            );
            return { anteriores };
        },
        onError: (err, _datos, contexto) => {
            queryClient.setQueryData(CLAVE, contexto?.anteriores);
            mostrarError(err);
        },
        onSettled: () => queryClient.invalidateQueries({ queryKey: CLAVE })
    });
}

export function useOrdenarTareas() {
    const api = useApi();
    const { t } = useIdioma();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (ids: string[]) =>
            api('/api/task/orden', { method: 'PATCH', body: { ids }, error: t.errores.guardarOrden }),
        // Igual que arriba, si no la tarea brinca a su lugar viejo al soltarla
        onMutate: async (ids) => {
            await queryClient.cancelQueries({ queryKey: CLAVE });
            const anteriores = queryClient.getQueryData<Tarea[]>(CLAVE);
            queryClient.setQueryData<Tarea[]>(CLAVE, (tareas) =>
                tareas
                    ?.map((tarea) => ({
                        ...tarea,
                        indice: ids.includes(tarea._id) ? ids.indexOf(tarea._id) : tarea.indice
                    }))
                    .sort((a, b) => a.indice - b.indice)
            );
            return { anteriores };
        },
        onError: (err, _ids, contexto) => {
            queryClient.setQueryData(CLAVE, contexto?.anteriores);
            mostrarError(err);
        },
        onSettled: () => queryClient.invalidateQueries({ queryKey: CLAVE })
    });
}

export function useEliminarTarea() {
    const api = useApi();
    const { t } = useIdioma();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) =>
            api('/api/task/' + id, { method: 'DELETE', error: t.errores.eliminarTarea }),
        onError: mostrarError,
        onSuccess: () => {
            toast.success(t.tareas.eliminada);
            queryClient.invalidateQueries({ queryKey: CLAVE });
        }
    });
}
