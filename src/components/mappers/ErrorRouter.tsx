import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { resetError } from "../store/errorSlice"
import { useNavigate } from "react-router"
import type { RootState } from "../store/store"


// renderizza se codice errore è in quelli selezionati, timeout giusto per stare sicuri che svuoti lo state solo dopo il render
const ErrorRouter = () => {

    const errorCode = useSelector((state: RootState) => state.error.errorCode)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        if(errorCode == 500) {
            navigate("/notAvailable")
            setTimeout(() => dispatch(resetError()), 60000)
    }   if(errorCode == 404) {
            navigate("/notFound")
            setTimeout(() => dispatch(resetError()), 60000)
    } 
    }, [errorCode, dispatch, navigate])

    return null
}

export default ErrorRouter