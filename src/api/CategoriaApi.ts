import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useSesion } from '@/auth/SesionContext';
import { useApi } from './useApi';
import { useIdioma } from '@/i18n/IdiomaContext';
import type { Categoria, CrearCategoria } from './types';

export function useGetCategorias() {
    const api = useApi();
    const { t } = useIdioma();
    const { isAuthenticated } = useSesion();

    return useQuery({
        queryKey: ['categorias'],
        queryFn: () => api<Categoria[]>('/api/categories', { error: t.errores.cargarCategorias }),
        enabled: isAuthenticated
    });
}

export function useCrearCategoria() {
    const api = useApi();
    const { t } = useIdioma();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (datos: CrearCategoria) =>
            api<Categoria>('/api/categories', {
                method: 'POST',
                body: datos,
                error: t.errores.crearCategoria
            }),
        onError: (err) => toast.error(err.message),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categorias'] })
    });
}

export function useEliminarCategoria() {
    const api = useApi();
    const { t } = useIdioma();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) =>
            api('/api/categories/' + id, { method: 'DELETE', error: t.errores.eliminarCategoria }),
        onError: (err) => toast.error(err.message),
        onSuccess: () => {
            toast.success(t.categorias.eliminada);
            queryClient.invalidateQueries({ queryKey: ['categorias'] });
            queryClient.invalidateQueries({ queryKey: ['tareas'] });
        }
    });
}
