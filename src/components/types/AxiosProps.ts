import type { AxiosResponse } from "axios"

export type AxiosProp = {
    path : string
    operation: (response: AxiosResponse)=> void
    errorOperation: (status? : number) => void
}