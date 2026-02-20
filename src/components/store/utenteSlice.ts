import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { UtenteInitialState } from "../states/UtenteStates"
import type { Utente } from "../types/Utente"

const initialState: Utente = UtenteInitialState

export const utenteSlice = createSlice({
    name: 'utente',
    initialState,
    reducers: {
        setUtente: (state, action: PayloadAction<Utente>) => {
            state.username = action.payload.username
            state.role     = action.payload.role
            state.id       = action.payload.id
            state.logged = true
        },

        logoutUser: () => {
            return initialState
        }
    }
})

export const {setUtente, logoutUser} = utenteSlice.actions

export default utenteSlice.reducer
