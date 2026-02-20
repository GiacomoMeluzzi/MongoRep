
export type ModalProps = {
    initialShow: boolean
    path?: string
    initialValue?: number | undefined
}

export type PropsModalCustom = {
    title: string
    textContent?: string
    btnTitle: string
    show?: boolean
    path?: string
    handleClose?: ()=> void
    secondbtn?: boolean
    btnTitle2?: string
    handleClose2?: ()=> void
    value?: number | undefined
    forceClose?: boolean
}
