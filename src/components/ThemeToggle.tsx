import { Moon, Sun } from 'lucide-react';
import { useIdioma } from '@/i18n/IdiomaContext';
import { useTheme } from './theme-provider';
import { Button } from './ui/button';

export default function ThemeToggle() {
    const { t } = useIdioma();
    const { theme, setTheme } = useTheme();
    const oscuro =
        theme === 'dark' ||
        (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    return (
        <Button
            variant="ghost"
            size="icon"
            aria-label={oscuro ? t.nav.modoClaro : t.nav.modoOscuro}
            onClick={() => setTheme(oscuro ? 'light' : 'dark')}
        >
            {oscuro ? <Sun /> : <Moon />}
        </Button>
    );
}
