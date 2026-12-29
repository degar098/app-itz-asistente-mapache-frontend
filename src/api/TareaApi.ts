import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { useAuth0 } from '@auth0/auth0-react';
import { toast } from 'sonner';
import type { Tarea, CrearTarea, ActualizarTarea } from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function useGetTareas() {
    const { getAccessTokenSilently, isAuthenticated } = useAuth0();

    const getTareasRequest = async (): Promise<Tarea[]> => {
        const accessToken = await getAccessTokenSilently();
        const res = await fetch(API_BASE_URL + '/api/task', {
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + accessToken,
                'Content-Type': 'application/json'
            }
        });
        if (!res.ok) throw new Error('Error al obtener las tareas');
        return res.json();
    };

    return useQuery({
        queryKey: ['tareas'],
        queryFn: getTareasRequest,
        enabled: isAuthenticated
    });
}

export function useCrearTarea() {
    const queryClient = useQueryClient();
    const { getAccessTokenSilently } = useAuth0();

const crearTareaRequest = async (datos: CrearTarea): Promise<Tarea> => {
    const accessToken = await getAccessTokenSilently();

    const formData = new FormData();
    formData.append('titulo', datos.titulo);
    if (datos.categorias_id) {
        formData.append('categorias_id', datos.categorias_id);
    }
    if (datos.imageFile) {
        formData.append('imageFile', datos.imageFile);
    }
    const res = await fetch(API_BASE_URL + '/api/task', {
        method: 'POST',
        headers: {
            Authorization: 'Bearer ' + accessToken
        },
        body: formData
    });
    if (!res.ok) throw new Error('Error al crear la tarea');
    return res.json();
};

    return useMutation({
        mutationFn: (datos: CrearTarea) => crearTareaRequest(datos),
        onError: (err) => {
            console.log(err);
            toast.error(err.toString());
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tareas'] });
        }
    });
}

export function useActualizarTarea() {
    const queryClient = useQueryClient();
    const { getAccessTokenSilently } = useAuth0();

    const actualizarTareaRequest = async ({
        id,
        datos
    }: {
        id: string;
        datos: ActualizarTarea;
    }): Promise<Tarea> => {
        const accessToken = await getAccessTokenSilently();
        const res = await fetch(API_BASE_URL + '/api/task/' + id, {
            method: 'PATCH',
            headers: {
                Authorization: 'Bearer ' + accessToken,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });
        if (!res.ok) throw new Error('Error al actualizar la tarea');
        return res.json();
    };

    return useMutation({
        mutationFn: actualizarTareaRequest,
        onError: (err) => {
            console.log(err);
            toast.error(err.toString());
        },
        onSuccess: () => {
            toast.success('Tarea actualizada');
            queryClient.invalidateQueries({ queryKey: ['tareas'] });
        }
    });
}

export function useEliminarTarea() {
    const queryClient = useQueryClient();
    const { getAccessTokenSilently } = useAuth0();

    const eliminarTareaRequest = async (id: string): Promise<void> => {
        const accessToken = await getAccessTokenSilently();
        const res = await fetch(API_BASE_URL + '/api/task/' + id, {
            method: 'DELETE',
            headers: {
                Authorization: 'Bearer ' + accessToken,
                'Content-Type': 'application/json'
            }
        });
        if (!res.ok) throw new Error('Error al eliminar la tarea');
    };

    return useMutation({
        mutationFn: (id: string) => eliminarTareaRequest(id),
        onError: (err) => {
            console.log(err);
            toast.error(err.toString());
        },
        onSuccess: () => {
            toast.success('Tarea eliminada');
            queryClient.invalidateQueries({ queryKey: ['tareas'] });
        }
    });
}
