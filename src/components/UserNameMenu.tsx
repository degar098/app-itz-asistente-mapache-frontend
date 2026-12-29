import { CircleUserRound} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";



export default function UserNameMenu() {
    const {user,logout}=useAuth0();
  return (
    <DropdownMenu>
        <DropdownMenuTrigger className='flex items-center px-3 bg-slate-50
                                        font-bold hover:text-blue-500 gap-2'>
            <CircleUserRound className="text-blue-500"/>
            {user?.email}
        </DropdownMenuTrigger>
        <DropdownMenuContent className='bg-slate-50 border-blue-500'>
            <DropdownMenuItem>
                <Link to='/user-profile'
                        className="font-bold hover:to-blue-500">
                    Perfil
                </Link>
            </DropdownMenuItem>
            <Separator/>
            <DropdownMenuItem>
                <Button className='flex flex-1 font-bold border-blue-500'
                        onClick={()=>logout()}>
                    Salir
                </Button>
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
  )
}
