import { CircleUserRound} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useNavigate } from "react-router";
import { useIdioma } from "@/i18n/IdiomaContext";
import { useSesion } from "@/auth/SesionContext";

export default function UserNameMenu() {
    const { t } = useIdioma();
    const { email, logout, demo } = useSesion();
    const navigate = useNavigate();
  return (
    <DropdownMenu>
        <DropdownMenuTrigger className='flex items-center rounded-md px-3 py-1.5
                                        font-semibold hover:bg-muted gap-2'>
            <CircleUserRound className="text-primary"/>
            <span className="sr-only lg:not-sr-only lg:max-w-48 lg:truncate">{email}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuItem onClick={()=>navigate('/user-profile')}>
                {t.nav.perfil}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={logout}>
                {demo ? t.nav.salirDemo : t.nav.cerrarSesion}
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
  )
}
