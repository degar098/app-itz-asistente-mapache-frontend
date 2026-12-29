import { useGetUser, useUpdateUser } from "@/api/UserApi";
import { useIdioma } from "@/i18n/IdiomaContext";
import UserProfileForm from "@/forms/user-profile-form/UserProfileForm"

export default function UserProfilePage() {
    const {data:user, isLoading, isError} = useGetUser();
    const { t } = useIdioma();
    const updateUserRequest = useUpdateUser();

    if(isLoading){
        return <p role="status" className="text-muted-foreground">{t.perfil.cargando}</p>
    }
    if (isError || !user ){
        return <p>{t.errores.cargarPerfil}</p>
    }

    return(
        <div className="mx-auto max-w-xl">
            <UserProfileForm
                onSave={updateUserRequest.mutate}
                getUser={user}/>
        </div>
    )

}
