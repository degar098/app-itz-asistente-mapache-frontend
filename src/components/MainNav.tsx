import { Button } from "./ui/button";
import UserNameMenu from "./UserNameMenu";
import { NavLink } from "react-router";
import { useSesion } from "@/auth/SesionContext";
import { ENLACES } from "./enlaces";

export default function MainNav() {
    const { login, isAuthenticated } = useSesion();

    if (!isAuthenticated)
        return (
            <Button variant="ghost" className="font-bold" onClick={login}>
                Iniciar sesión
            </Button>
        );

    return (
        <nav className="flex gap-1 items-center">
            {ENLACES.map(({ a, texto }) => (
                <NavLink
                    key={a}
                    to={a}
                    className="rounded-md px-3 py-1.5 font-semibold hover:bg-muted aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
                >
                    {texto}
                </NavLink>
            ))}
            <UserNameMenu />
        </nav>
    );
}
