import { Button, Modal } from "react-bootstrap"
import type { PropsModalCustom } from "../types/ModalTypes"

function ModalCustom(
        {show, handleClose, title, textContent, btnTitle,
            secondbtn, handleClose2, btnTitle2
        } : PropsModalCustom) {
    return (
        <> 
            <Modal show={show} onHide={handleClose}>
                <Modal.Header>{title}</Modal.Header>
                <Modal.Body>{textContent}</Modal.Body>
                <Modal.Footer>
                    <Button
                        onClick={handleClose}
                    >
                            {btnTitle}
                    </Button>
                    {secondbtn && 
                    <Button onClick={handleClose2}>{btnTitle2}</Button>
                    }
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default ModalCustom