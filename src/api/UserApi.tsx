import type { User, UpdateUser, BackEndUser } from './types';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useSesion } from '@/auth/SesionContext';
import { useApi } from './useApi';

export function useCreateUser() {
    const api = useApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (user: User) =>
            api<BackEndUser>('/api/user', { method: 'POST', body: user, error: 'Error al crear el usuario' }),
        onError: (err) => toast.error(err.message),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['user'] })
    });
}

export function useUpdateUser() {
    const api = useApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData: UpdateUser) =>
            api<BackEndUser>('/api/user', {
                method: 'PUT',
                body: formData,
                error: 'Error al actualizar el usuario'
            }),
        onError: (err) => toast.error(err.message),
        onSuccess: () => {
            toast.success('Perfil de usuario actualizado');
            queryClient.invalidateQueries({ queryKey: ['user'] });
        }
    });
}

export function useGetUser() {
    const api = useApi();
    const { isAuthenticated } = useSesion();

    return useQuery({
        queryKey: ['user'],
        queryFn: () => api<BackEndUser>('/api/user', { error: 'Error al obtener los datos del usuario' }),
        enabled: isAuthenticated
    });
}
