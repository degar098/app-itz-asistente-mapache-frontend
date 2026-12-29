import { createContext, useContext } from 'react';

export type Sesion = {
    isAuthenticated: boolean;
    isLoading: boolean;
    demo: boolean;
    // sub de Auth0, o "demo". Va en la llave de localStorage para no mezclar cuentas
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
