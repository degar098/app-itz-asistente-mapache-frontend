import { useCallback } from 'react';
import { useSesion } from '@/auth/SesionContext';
import { demoApi } from '@/demo/demoApi';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type Opciones = {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    body?: unknown;
    error: string;
};

// Hace las peticiones a la API con el token del usuario.
// En modo demo responde con datos guardados en el navegador.
export function useApi() {
    const { demo, getToken } = useSesion();

    return useCallback(
        async <T>(ruta: string, { method = 'GET', body, error }: Opciones): Promise<T> => {
            if (demo) return demoApi(method, ruta, body) as Promise<T>;

            const esFormulario = body instanceof FormData;
            const res = await fetch(API_BASE_URL + ruta, {
                method,
                headers: {
                    Authorization: 'Bearer ' + (await getToken()),
                    ...(!esFormulario && { 'Content-Type': 'application/json' })
                },
                body: esFormulario ? body : body === undefined ? undefined : JSON.stringify(body)
            });
            if (!res.ok) throw new Error(error);
            return res.json();
        },
        [demo, getToken]
    );
}
