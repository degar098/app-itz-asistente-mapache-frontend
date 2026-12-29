import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useSesion } from '@/auth/SesionContext';
import { useApi } from './useApi';
import type { Categoria, CrearCategoria } from './types';

export function useGetCategorias() {
    const api = useApi();
    const { isAuthenticated } = useSesion();

    return useQuery({
        queryKey: ['categorias'],
        queryFn: () => api<Categoria[]>('/api/categories', { error: 'Error al obtener las categorías' }),
        enabled: isAuthenticated
    });
}

export function useCrearCategoria() {
    const api = useApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (datos: CrearCategoria) =>
            api<Categoria>('/api/categories', {
                method: 'POST',
                body: datos,
                error: 'Error al crear la categoría'
            }),
        onError: (err) => toast.error(err.message),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categorias'] })
    });
}

export function useEliminarCategoria() {
    const api = useApi();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) =>
            api('/api/categories/' + id, { method: 'DELETE', error: 'Error al eliminar la categoría' }),
        onError: (err) => toast.error(err.message),
        onSuccess: () => {
            toast.success('Categoría eliminada');
            queryClient.invalidateQueries({ queryKey: ['categorias'] });
            queryClient.invalidateQueries({ queryKey: ['tareas'] });
        }
    });
}
