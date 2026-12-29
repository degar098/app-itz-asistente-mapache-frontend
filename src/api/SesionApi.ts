import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useSesion } from '@/auth/SesionContext';
import { useApi } from './useApi';
import { useIdioma } from '@/i18n/IdiomaContext';
import type { SesionPomodoro, IniciarSesion, EstatusSesion } from './types';

export function useIniciarSesion() {
    const api = useApi();
    const { t } = useIdioma();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (datos: IniciarSesion) =>
            api<SesionPomodoro>('/api/sessions', {
                method: 'POST',
                body: datos,
                error: t.errores.iniciarSesion
            }),
        onError: (err) => toast.error(err.message),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sesiones'] })
    });
}

export function useActualizarSesion() {
    const api = useApi();
    const { t } = useIdioma();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, estatus }: { id: string; estatus: EstatusSesion }) =>
            api<SesionPomodoro>('/api/sessions/' + id, {
                method: 'PATCH',
                body: { estatus },
                error: t.errores.actualizarSesion
            }),
        onError: (err) => toast.error(err.message),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sesiones'] })
    });
}

// Un año alcanza para la racha y las gráficas. Vienen de la más nueva a la más vieja.
export function useHistorialSesiones() {
    const api = useApi();
    const { t } = useIdioma();
    const { isAuthenticated } = useSesion();

    return useQuery({
        queryKey: ['sesiones'],
        queryFn: () => {
            const desde = new Date();
            desde.setFullYear(desde.getFullYear() - 1);
            return api<SesionPomodoro[]>('/api/sessions?from=' + desde.toISOString(), {
                error: t.errores.cargarHistorial
            });
        },
        enabled: isAuthenticated
    });
}
