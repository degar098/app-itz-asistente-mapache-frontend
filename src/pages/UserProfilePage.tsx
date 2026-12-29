import { useGetUser, useUpdateUser } from "@/api/UserApi";
import UserProfileForm from "@/forms/user-profile-form/UserProfileForm"

export default function UserProfilePage() {
    const {data:user, isLoading, isError} = useGetUser();
    const updateUserRequest = useUpdateUser();

    if(isLoading){
        return <p role="status" className="text-muted-foreground">Cargando perfil…</p>
    }
    if (isError || !user ){
        return <p>No se pudieron obtener los datos del usuario. Recarga la página para intentarlo de nuevo.</p>
    }

    return(
        <div className="mx-auto max-w-xl">
            <UserProfileForm
                onSave={updateUserRequest.mutate}
                getUser={user}/>
        </div>
    )

}
