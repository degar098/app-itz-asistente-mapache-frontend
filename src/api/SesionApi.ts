import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { useAuth0 } from '@auth0/auth0-react';
import { toast } from 'sonner';
import type { SesionPomodoro, IniciarSesion } from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function useIniciarSesion() {
    const queryClient = useQueryClient();
    const { getAccessTokenSilently } = useAuth0();

    const iniciarSesionRequest = async (datos: IniciarSesion): Promise<SesionPomodoro> => {
        const accessToken = await getAccessTokenSilently();
        const res = await fetch(API_BASE_URL + '/api/sessions', {
            method: 'POST',
            headers: {
                Authorization: 'Bearer ' + accessToken,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });
        if (!res.ok) throw new Error('Error al iniciar la sesión');
        return res.json();
    };

    return useMutation({
        mutationFn: (datos: IniciarSesion) => iniciarSesionRequest(datos),
        onError: (err) => {
            console.log(err);
            toast.error(err.toString());
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['sesiones'] });
        }
    });
}

export function useActualizarSesion() {
    const queryClient = useQueryClient();
    const { getAccessTokenSilently } = useAuth0();

    const actualizarSesionRequest = async ({
        id,
        estatus
    }: {
        id: string;
        estatus: 'completado' | 'cancelado' | 'pausado';
    }): Promise<SesionPomodoro> => {
        const accessToken = await getAccessTokenSilently();
        const res = await fetch(API_BASE_URL + '/api/sessions/' + id, {
            method: 'PATCH',
            headers: {
                Authorization: 'Bearer ' + accessToken,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ estatus })
        });
        if (!res.ok) throw new Error('Error al actualizar la sesión');
        return res.json();
    };

    return useMutation({
        mutationFn: actualizarSesionRequest,
        onError: (err) => {
            console.log(err);
            toast.error(err.toString());
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['sesiones'] });
        }
    });
}

export function useHistorialSesiones() {
    const { getAccessTokenSilently, isAuthenticated } = useAuth0();

    const historialRequest = async (): Promise<SesionPomodoro[]> => {
        const accessToken = await getAccessTokenSilently();
        const res = await fetch(API_BASE_URL + '/api/sessions', {
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + accessToken,
                'Content-Type': 'application/json'
            }
        });
        if (!res.ok) throw new Error('Error al obtener el historial');
        return res.json();
    };

    return useQuery({
        queryKey: ['sesiones'],
        queryFn: historialRequest,
        enabled: isAuthenticated
    });
}
