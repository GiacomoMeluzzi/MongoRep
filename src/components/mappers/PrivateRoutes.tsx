import { useSelector } from "react-redux"
import type { RootState } from "../store/store";
import { Navigate, Outlet } from "react-router";


export const PrivateRoute = () => {
        
  const isLogged = useSelector((state: RootState) => state.utente.logged)

  return isLogged ? <Outlet /> : <Navigate to="/login" />;
}

// Per impedire accesso a pagine di errore senza motivo (errocode deve essere valorizzato)
export const BlockedRoute = () => {
        
  const isError = useSelector((state: RootState) => state.error)

  return isError.errorCode ? <Outlet /> : <Navigate to="/login" />;
}
