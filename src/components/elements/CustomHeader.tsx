import { Button } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router"
import { logoutUser } from "../store/utenteSlice"
import useModal from "../functions/useModal"
import ModalCustom from "./ModalCustom"
import type { RootState } from "../store/store"

const CustomHeader = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const isLogged = useSelector((state : RootState) => state.utente.logged)
    const {show, openModal, handleClose} = useModal({initialShow: false, path:"/login"})

    const handleLogout = () => {
        dispatch(logoutUser())
        handleClose()
    }

    return (
        <>
            <header>
                {
                    isLogged === true ?
                <>
                    <Button
                        className="ms-3"
                        onClick={()=> navigate("")}
                    >
                        I miei corsi
                    </Button>

                    <Button
                        className="ms-3"
                        onClick={()=> navigate("")}
                    >
                        Voti
                    </Button>

                    <Button
                        className="ms-3"
                        onClick={()=> navigate("")}
                    >
                        Appunti
                    </Button>

                    <Button
                        className="ms-3"
                        onClick={() => openModal()}
                    >
                        Logout
                    </Button>
                </>
                :
                <Button
                     className="ms-3"
                     onClick={() => navigate("/login")}
                >
                    Login
                </Button>
                }
            </header>

            <ModalCustom
                    show={show}
                    title={"Conferma"} 
                    textContent={"Sei sicuro di voler eseguire il logout?"} 
                    btnTitle={"Sì"}
                    handleClose={() => handleLogout()}
                    secondbtn= {true}
                    btnTitle2={"No"}
                    handleClose2={handleClose}
            >
            </ModalCustom>
        </>
    )

}

export default CustomHeader