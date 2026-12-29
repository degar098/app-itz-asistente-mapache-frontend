import { useCallback } from 'react';
import { useSesion } from '@/auth/SesionContext';
import { demoApi } from '@/demo/demoApi';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type Opciones = {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    body?: unknown;
    error: string;
};

// Todas las peticiones pasan por aquí. En la demo no sale nada a la red, contesta demoApi.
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
                    // con FormData el navegador pone el Content-Type, porque lleva el boundary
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
