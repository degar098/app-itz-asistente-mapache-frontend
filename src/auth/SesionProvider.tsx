import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useQueryClient } from '@tanstack/react-query';
import { reiniciarDemo, traducirDemo } from '@/demo/demoApi';
import { useIdioma } from '@/i18n/IdiomaContext';
import { SesionContext } from './SesionContext';

const CLAVE_DEMO = 'mapache-demo';

function leerDemo() {
    try {
        return sessionStorage.getItem(CLAVE_DEMO) === '1';
    } catch {
        return false;
    }
}

function guardarDemo(activa: boolean) {
    try {
        if (activa) sessionStorage.setItem(CLAVE_DEMO, '1');
        else sessionStorage.removeItem(CLAVE_DEMO);
    } catch {
        // sessionStorage bloqueado: la demo funciona igual, solo no aguanta un F5
    }
}

// El resto de la app usa useSesion() y no useAuth0(), así no tiene que saber si está en la demo.
export default function SesionProvider({ children }: { children: React.ReactNode }) {
    const auth = useAuth0();
    const queryClient = useQueryClient();
    const { t } = useIdioma();
    const [demoActiva, setDemoActiva] = useState(leerDemo);
    const demo = demoActiva && !auth.isAuthenticated;

    const { loginWithRedirect, logout: logoutAuth0, getAccessTokenSilently } = auth;

    const login = useCallback(() => {
        guardarDemo(false);
        void loginWithRedirect();
    }, [loginWithRedirect]);

    const entrarDemo = useCallback(() => {
        reiniciarDemo(t.demo);
        queryClient.clear();
        guardarDemo(true);
        setDemoActiva(true);
    }, [queryClient, t]);

    useEffect(() => {
        if (!demo) return;
        traducirDemo(t.demo);
        void queryClient.invalidateQueries();
    }, [demo, t, queryClient]);

    const logout = useCallback(() => {
        queryClient.clear();
        if (demo) {
            guardarDemo(false);
            setDemoActiva(false);
        } else {
            void logoutAuth0();
        }
    }, [demo, logoutAuth0, queryClient]);

    const valor = useMemo(
        () => ({
            isAuthenticated: demo || auth.isAuthenticated,
            isLoading: !demo && auth.isLoading,
            demo,
            clave: demo ? 'demo' : (auth.user?.sub ?? 'anonimo'),
            email: demo ? t.demo.usuario : auth.user?.email,
            login,
            logout,
            entrarDemo,
            getToken: () => getAccessTokenSilently()
        }),
        [demo, t, auth.isAuthenticated, auth.isLoading, auth.user, login, logout, entrarDemo, getAccessTokenSilently]
    );

    return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>;
}
