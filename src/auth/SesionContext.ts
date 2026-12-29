import { createContext, useContext } from 'react';

export type Sesion = {
    isAuthenticated: boolean;
    isLoading: boolean;
    demo: boolean;
    // Identifica al usuario para separar sus datos guardados en el navegador
    clave: string;
    email?: string;
    login: () => void;
    logout: () => void;
    entrarDemo: () => void;
    getToken: () => Promise<string>;
};

export const SesionContext = createContext<Sesion | undefined>(undefined);

export function useSesion() {
    const sesion = useContext(SesionContext);
    if (!sesion) throw new Error('useSesion debe usarse dentro de SesionProvider');
    return sesion;
}
