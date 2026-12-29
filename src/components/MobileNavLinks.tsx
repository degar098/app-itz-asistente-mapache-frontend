import { Link } from "react-router";
import { Button } from "./ui/button";
import { useAuth0 } from "@auth0/auth0-react";

export default function MobileNavLinks() {
    const { logout } = useAuth0();

    return (
        <>
            <Link to="/tareas"
                className="flex items-center px-3 font-bold hover:text-blue-500 mx-4">
                Tareas
            </Link>
            <Link to="/pomodoro"
                className="flex items-center px-3 font-bold hover:text-blue-500 mx-4">
                Pomodoro
            </Link>
            <Link to="/user-profile"
                className="flex items-center px-3 font-bold hover:text-blue-500 mx-4">
                Perfil
            </Link>
            <Button
                variant="ghost"
                onClick={() => logout()}
                className="flex items-center px-3 font-bold hover:text-red-500 mx-4 justify-start">
                Salir
            </Button>
        </>
    );
}