import { useState } from "react"
import type { ModalProps } from "../types/ModalTypes"
import { useNavigate } from "react-router"

const useModal = ({path, initialShow, initialValue}: ModalProps) => {

    const navigate = useNavigate()
    const [show, setShow] = useState(initialShow)
    const [value, setValue] = useState(initialValue)
    
    const handleClose = () => {
        setShow(initialShow)
        if (path) {
            navigate(path)
        }
    }

    const forceClose = () => {
        setShow(false)
    }

    const openModal = (value?: number) => {
        setShow(true)
        if (value) {
        setValue(value)
        }
    }

    return {show, value, handleClose, openModal, forceClose}

}

export default useModal