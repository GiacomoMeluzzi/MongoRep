import axios from "axios"
import { store } from "../store/store"
import { setError } from "../store/errorSlice"


const axiosApi = axios.create(
    {
        baseURL:"/user",
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        }
    }
)

axiosApi.interceptors.response.use(
        (response) => { 
            return response 
        }, (error) => {
            if(error.response) {
                const statusCode = error.response.status
                store.dispatch(setError({errorCode : statusCode}))
            }
            return Promise.reject(error)
        })
    
export default axiosApi