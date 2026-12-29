import type { User, UpdateUser, BackEndUser } from './types';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useSesion } from '@/auth/SesionContext';
import { useApi } from './useApi';
import { useIdioma } from '@/i18n/IdiomaContext';

export function useCreateUser() {
    const api = useApi();
    const { t } = useIdioma();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (user: User) =>
            api<BackEndUser>('/api/user', { method: 'POST', body: user, error: t.errores.crearUsuario }),
        onError: (err) => toast.error(err.message),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['user'] })
    });
}

export function useUpdateUser() {
    const api = useApi();
    const { t } = useIdioma();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (formData: UpdateUser) =>
            api<BackEndUser>('/api/user', {
                method: 'PUT',
                body: formData,
                error: t.errores.actualizarPerfil
            }),
        onError: (err) => toast.error(err.message),
        onSuccess: () => {
            toast.success(t.perfil.guardado);
            queryClient.invalidateQueries({ queryKey: ['user'] });
        }
    });
}

export function useGetUser() {
    const api = useApi();
    const { t } = useIdioma();
    const { isAuthenticated } = useSesion();

    return useQuery({
        queryKey: ['user'],
        queryFn: () => api<BackEndUser>('/api/user', { error: t.errores.cargarPerfil }),
        enabled: isAuthenticated
    });
}
