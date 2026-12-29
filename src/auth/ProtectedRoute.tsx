import { Navigate, Outlet } from "react-router"
import { useSesion } from "./SesionContext";

export default function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useSesion();
    if(isLoading)
      return null;
    if(isAuthenticated)
      return<Outlet/>
    return(
      <Navigate to="/" replace/>
    )

}
