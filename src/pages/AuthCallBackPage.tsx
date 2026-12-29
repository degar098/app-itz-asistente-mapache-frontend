import { useCreateUser } from "@/api/UserApi";
import Mapache from "@/components/mapache/Mapache";
import { useIdioma } from "@/i18n/IdiomaContext";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";

export default function AuthCallBackPage() {
    const navigate = useNavigate();
    const { t } = useIdioma();
    const {user, isLoading}=useAuth0();
    const {mutateAsync: crearUsuario} = useCreateUser();

    const hasCreatedUser=useRef(false)

    useEffect(()=>{
        if(isLoading || hasCreatedUser.current) return;
        if(!user?.sub || !user.email){
            navigate('/', {replace: true});
            return;
        }
        // Primero crear el usuario y luego navegar. Al revés, /tareas pide datos de alguien que
        // todavía no existe y el backend contesta 401.
        hasCreatedUser.current=true;
        crearUsuario({auth0Id: user.sub, email: user.email})
            .then(()=>navigate('/tareas', {replace: true}))
            .catch(()=>navigate('/', {replace: true}));
    },[crearUsuario, isLoading, navigate, user])
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <Mapache animo="normal" className="w-40"/>
        <p role="status" className="text-muted-foreground">{t.perfil.preparando}</p>
    </div>
  )
}
