import axios from "axios"
import axiosApi from "./axiosApi"
import type { AxiosProp } from "../types/AxiosProps"

const useAxios = ({path, operation, errorOperation}: AxiosProp) => {

    const callAxiosGet = async (params: unknown) => {
        try {
            const response = await axiosApi.get(path, { params })
            operation(response)
        } catch (error: unknown) {   
                if (axios.isAxiosError(error)) 
                {
                    const errCode = error?.response?.status
                    if(errCode) {     
                        errorOperation(errCode)
                    }
                } else {
                    console.log("Errore sconosciuto -> ", error)
                }
        }
    }   

    const callAxiosPost = async (params: unknown, body: unknown) => {
        try {
            const response = await axiosApi.post(path, body, { params })
            operation(response)
        } catch (error:unknown) {
                if (axios.isAxiosError(error)) 
                {
                    const errCode = error?.response?.status
                    if(errCode) {     
                        errorOperation()
                    }
                } else {
                    console.log("Errore sconosciuto -> ", error)
                }
        }

    }

    return {callAxiosGet, callAxiosPost}
}

export default useAxios