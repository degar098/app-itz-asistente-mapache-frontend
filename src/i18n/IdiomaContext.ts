import { createContext, useContext } from 'react';
import type { Textos } from './es';
import type { Idioma } from './idiomas';

type ValorIdioma = {
    idioma: Idioma;
    etiqueta: string;
    t: Textos;
    cambiarIdioma: (idioma: Idioma) => void;
};

export const IdiomaContext = createContext<ValorIdioma | undefined>(undefined);

export function useIdioma() {
    const valor = useContext(IdiomaContext);
    if (!valor) throw new Error('useIdioma debe usarse dentro de IdiomaProvider');
    return valor;
}
