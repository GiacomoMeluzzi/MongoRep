import useModal from "../functions/useModal"
import ModalCustom from "../elements/ModalCustom"
import useAxios from "../functions/useAxios"
import type { UtenteLogin } from "../types/Utente"
import { Button, Container } from "react-bootstrap"
import { useForm, type SubmitHandler } from "react-hook-form"
import { UtenteLoginInitialState } from "../states/UtenteStates"
import { useNavigate } from "react-router"
import { useDispatch } from "react-redux"
import { setUtente } from "../store/utenteSlice"
import { useState } from "react"
import { ReadyGenericNumber } from "../states/ModalReady"
import { DefaultMessages } from "../states/DefaultMessages"

const Login = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [errorCode, setErrorCode] = useState(0)
    const {show, handleClose, openModal} = useModal({initialShow: false})
    const defaultValues : UtenteLogin = UtenteLoginInitialState
    const {register, handleSubmit, reset, formState:{errors}} = useForm<UtenteLogin>({defaultValues, reValidateMode: "onChange"})
    const{ callAxiosPost } = useAxios({ 
        path: "/tryLogin",
        operation: response => {
            dispatch(setUtente(response.data))
            navigate("/home")
        },
        errorOperation: errorCode => {
            setErrorCode(errorCode!) 
            openModal()
        }
    })


    const handleButtonPress : SubmitHandler<UtenteLogin> = (data : UtenteLogin) => {
            callAxiosPost(null, data)
    }
    
    const resetData = () => {
        reset(defaultValues)
    }

    return (
        <Container>
            <form
                onSubmit={handleSubmit(handleButtonPress)}
                onReset={resetData}
            >
                <div>
                    <label 
                        className="form-label"
                    >
                        <strong>
                            Username
                        </strong>
                    </label>
                    <input
                        type="text"
                        className={`form-control mt-2, ms-2 ${errors.username ? "is-invalid" : ""}`}
                            {...register("username", {required : {value :true, message: DefaultMessages.errUsername}})}
                        />
                        {errors?.username && <span className="text-danger">{errors?.username?.message}</span>}
                </div>

                <div>
                    <label 
                        className="form-label"
                    >
                        <strong>
                            Password: 
                        </strong>
                    </label>
                        <input
                            type="password"
                            className={`form-control mt-2, ms-2 ${errors.password ? "is-invalid" : ""}`}
                            {...register("password", {required : {value :true, message: DefaultMessages.errPsw}})}
                        />
                            {errors?.password && <span className="text-danger">{errors?.password?.message}</span>}
                </div>

                <Button
                    type="submit"
                    className="ms-3 mt-3"
                >
                    Login!
                </Button>

                <Button
                    type="reset"
                    className="ms-3 mt-3"
                >
                    Cancella dato
                </Button>
            
            </form>

                { 
                    errorCode !== 0 &&
                    <ModalCustom 
                        {...ReadyGenericNumber}
                        show = {show}
                        handleClose={(handleClose)}
                        textContent={`Codice errore ${errorCode}`}     
                    />
                }

        </Container>
    )

}

export default Login