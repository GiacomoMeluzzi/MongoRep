import type { Utente, UtenteLogin } from "../types/Utente";

export const UtenteInitialState : Utente = {
    id: "",
    username: "",
    role: null,
    logged: false
}

export const UtenteLoginInitialState : UtenteLogin = {
    username: "",
    password : ""
}