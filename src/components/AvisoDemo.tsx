import { useSesion } from '@/auth/SesionContext';

export default function AvisoDemo() {
    const { demo, login } = useSesion();
    if (!demo) return null;

    return (
        <div className="bg-secondary px-4 py-2 text-center text-sm">
            Estás en la demo: los datos son de ejemplo y se borran al cerrar la pestaña.{' '}
            <button onClick={login} className="font-semibold text-primary underline underline-offset-4">
                Crear mi cuenta
            </button>
        </div>
    );
}
