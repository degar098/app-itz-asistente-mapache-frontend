import { Moon, Sun } from 'lucide-react';
import { useTheme } from './theme-provider';
import { Button } from './ui/button';

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const oscuro =
        theme === 'dark' ||
        (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    return (
        <Button
            variant="ghost"
            size="icon"
            aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            onClick={() => setTheme(oscuro ? 'light' : 'dark')}
        >
            {oscuro ? <Sun /> : <Moon />}
        </Button>
    );
}
