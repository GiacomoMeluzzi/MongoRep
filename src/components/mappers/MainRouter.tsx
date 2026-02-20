import { Route, Routes } from "react-router"
import Home from "../pages/Home"
import Login from "../pages/Login"
import { NotAvailable, NotFound } from "../errorPages/ErrorPages"
import { BlockedRoute } from "./PrivateRoutes"

export const MainRouter = () => {

    return (
        <>      
                <Routes>
                    
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/home" element={<Home/>}/>

                    <Route element={<BlockedRoute/>}>  
                        <Route path="/notFound" element={<NotFound/>}/>
                        <Route path="/notAvailable" element={<NotAvailable/>}/>
                    </Route>
                </Routes>
        </>
    )
}
