import { useIdioma } from '@/i18n/IdiomaContext';
import { useSesion } from '@/auth/SesionContext';

export default function AvisoDemo() {
    const { t } = useIdioma();
    const { demo, login } = useSesion();
    if (!demo) return null;

    return (
        <div className="bg-secondary px-4 py-2 text-center text-sm">
            {t.demo.aviso}{' '}
            <button onClick={login} className="font-semibold text-primary underline underline-offset-4">
                {t.demo.crearCuenta}
            </button>
        </div>
    );
}
