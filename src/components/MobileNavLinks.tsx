import { NavLink } from "react-router";
import { Button } from "./ui/button";
import { useSesion } from "@/auth/SesionContext";
import { ENLACES } from "./enlaces";

type Props = { alNavegar: () => void };

export default function MobileNavLinks({ alNavegar }: Props) {
    const { logout, demo } = useSesion();

    return (
        <nav className="flex flex-col gap-1 px-3">
            {[...ENLACES, { a: '/user-profile', texto: 'Perfil' }].map(({ a, texto }) => (
                <NavLink
                    key={a}
                    to={a}
                    onClick={alNavegar}
                    className="rounded-md px-3 py-2.5 font-semibold hover:bg-muted aria-[current=page]:bg-secondary"
                >
                    {texto}
                </NavLink>
            ))}
            <Button variant="ghost" onClick={logout} className="h-11 justify-start px-3 text-base font-semibold">
                {demo ? 'Salir de la demo' : 'Cerrar sesión'}
            </Button>
        </nav>
    );
}
