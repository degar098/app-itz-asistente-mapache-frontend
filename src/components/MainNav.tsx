import { Button } from "./ui/button";
import UserNameMenu from "./UserNameMenu";
import { NavLink } from "react-router";
import { useSesion } from "@/auth/SesionContext";
import { useIdioma } from "@/i18n/IdiomaContext";
import { ENLACES } from "./enlaces";

export default function MainNav() {
    const { t } = useIdioma();
    const { login, isAuthenticated } = useSesion();

    if (!isAuthenticated)
        return (
            <Button variant="ghost" className="font-bold" onClick={login}>
                {t.nav.iniciarSesion}
            </Button>
        );

    return (
        <nav className="flex gap-1 items-center">
            {ENLACES.map(({ a, texto }) => (
                <NavLink
                    key={a}
                    to={a}
                    className="rounded-md px-2 lg:px-3 py-1.5 font-semibold whitespace-nowrap hover:bg-muted aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
                >
                    {t.nav[texto]}
                </NavLink>
            ))}
            <UserNameMenu />
        </nav>
    );
}
