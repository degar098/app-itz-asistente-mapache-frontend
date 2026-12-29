import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "./ui/button";
import UserNameMenu from "./UserNameMenu";
import { Link } from "react-router";

export default function MainNav() {
    const { loginWithRedirect, isAuthenticated } = useAuth0();

    return (
        <span className="flex space-x-2 items-center">
            {isAuthenticated && (
                <>
                <Link to="/tareas"
                    className="font-bold hover:text-blue-500 px-2">
                    Tareas
                </Link>
                <Link to="/pomodoro"
                        className="font-bold hover:text-blue-500 px-2">
                        Pomodoro
                </Link>
                </>

            )}
            {isAuthenticated ? (
                <UserNameMenu />
            ) : (
                <Button variant="ghost"
                    className="font-bold hover:text-blue-500 hover:bg-white"
                    onClick={async () => await loginWithRedirect()}>
                    Log In
                </Button>
            )}
        </span>
    );
}
