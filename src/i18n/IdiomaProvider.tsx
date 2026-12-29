import { useCallback, useEffect, useMemo, useState } from 'react';
import { IdiomaContext } from './IdiomaContext';
import { esIdioma, IDIOMAS, TEXTOS, type Idioma } from './idiomas';

const CLAVE = 'idioma';

// Primero lo que haya elegido, luego el primer idioma del navegador que tengamos, y si no, español.
function idiomaInicial(): Idioma {
    try {
        const guardado = localStorage.getItem(CLAVE);
        if (esIdioma(guardado)) return guardado;
    } catch {
        // localStorage bloqueado
    }
    return navigator.languages.map((l) => l.split('-')[0]).find(esIdioma) ?? 'es';
}

export default function IdiomaProvider({ children }: { children: React.ReactNode }) {
    const [idioma, setIdioma] = useState(idiomaInicial);
    const etiqueta = IDIOMAS.find((i) => i.codigo === idioma)!.etiqueta;

    // El chino y el japonés comparten caracteres que se dibujan distinto; lang decide cuál se usa
    useEffect(() => {
        document.documentElement.lang = etiqueta;
    }, [etiqueta]);

    const cambiarIdioma = useCallback((nuevo: Idioma) => {
        setIdioma(nuevo);
        try {
            localStorage.setItem(CLAVE, nuevo);
        } catch {
            // se queda hasta recargar
        }
    }, []);

    const valor = useMemo(
        () => ({ idioma, etiqueta, t: TEXTOS[idioma], cambiarIdioma }),
        [idioma, etiqueta, cambiarIdioma]
    );

    return <IdiomaContext.Provider value={valor}>{children}</IdiomaContext.Provider>;
}
