import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { ErrorState } from "../types/ErrorTypes"
import { InitialErrorState } from "../states/ErrorStates"

const initialState : ErrorState = InitialErrorState

export const errorSlice = createSlice({
    name: 'error',
    initialState,
    reducers: {
        setError: (state, action: PayloadAction<ErrorState>) => {
            state.errorCode = action.payload.errorCode
        },
        resetError: (state) => {
            state.errorCode = initialState.errorCode
        }
    }
})

export const {setError, resetError} = errorSlice.actions

export default errorSlice.reducer
