import { Languages } from 'lucide-react';
import { useIdioma } from '@/i18n/IdiomaContext';
import { IDIOMAS } from '@/i18n/idiomas';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger
} from './ui/dropdown-menu';

export default function SelectorIdioma() {
    const { idioma, t, cambiarIdioma } = useIdioma();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                aria-label={t.nav.idioma}
                className="flex h-9 items-center gap-1 rounded-md px-2 text-sm font-semibold uppercase outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
            >
                <Languages className="size-4" />
                {idioma}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-40">
                <DropdownMenuRadioGroup value={idioma} onValueChange={cambiarIdioma}>
                    {IDIOMAS.map(({ codigo, nombre, etiqueta }) => (
                        <DropdownMenuRadioItem key={codigo} value={codigo} lang={etiqueta} closeOnClick>
                            {nombre}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
