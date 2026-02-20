import { configureStore } from "@reduxjs/toolkit"
import { utenteSlice } from "./utenteSlice"
import { errorSlice } from "./errorSlice"


export const store = configureStore({
    reducer: {
                utente: utenteSlice.reducer,
                error : errorSlice.reducer
        }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch