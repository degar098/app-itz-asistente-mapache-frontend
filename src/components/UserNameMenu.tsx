import { CircleUserRound} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useNavigate } from "react-router";
import { useSesion } from "@/auth/SesionContext";

export default function UserNameMenu() {
    const { email, logout, demo } = useSesion();
    const navigate = useNavigate();
  return (
    <DropdownMenu>
        <DropdownMenuTrigger className='flex items-center rounded-md px-3 py-1.5
                                        font-semibold hover:bg-muted gap-2'>
            <CircleUserRound className="text-primary"/>
            <span className="max-w-48 truncate">{email}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuItem onClick={()=>navigate('/user-profile')}>
                Perfil
            </DropdownMenuItem>
            <DropdownMenuItem onClick={logout}>
                {demo ? 'Salir de la demo' : 'Cerrar sesión'}
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
  )
}
