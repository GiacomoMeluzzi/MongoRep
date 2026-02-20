export type Utente = {

    id: string,
    username: string,
    role: "PROFESSORE" | "ALUNNO" | null,
    logged: boolean

}

export type UtenteLogin = {
    username: string,
    password: string
}