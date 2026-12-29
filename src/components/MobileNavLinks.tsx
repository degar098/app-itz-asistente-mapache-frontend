import { NavLink } from "react-router";
import { Button } from "./ui/button";
import { useSesion } from "@/auth/SesionContext";
import { useIdioma } from "@/i18n/IdiomaContext";
import { ENLACES } from "./enlaces";

type Props = { alNavegar: () => void };

export default function MobileNavLinks({ alNavegar }: Props) {
    const { t } = useIdioma();
    const { logout, demo } = useSesion();

    return (
        <nav className="flex flex-col gap-1 px-3">
            {[...ENLACES, { a: '/user-profile', texto: 'perfil' } as const].map(({ a, texto }) => (
                <NavLink
                    key={a}
                    to={a}
                    onClick={alNavegar}
                    className="rounded-md px-3 py-2.5 font-semibold hover:bg-muted aria-[current=page]:bg-secondary"
                >
                    {t.nav[texto]}
                </NavLink>
            ))}
            <Button variant="ghost" onClick={logout} className="h-11 justify-start px-3 text-base font-semibold">
                {demo ? t.nav.salirDemo : t.nav.cerrarSesion}
            </Button>
        </nav>
    );
}
