import { Container } from "react-bootstrap"
import { Link } from "react-router"

export const NotAvailable = () => {

    return (
        <Container>
            <h1 className="text-danger">500</h1>
            <h3>
                Il server non è disponibile. 
                <Link to="/login"> Indietro</Link>
            </h3>
        </Container>
    )

}

export const NotFound = () => {

    return (
        <Container>
            <h1 className="text-danger">404</h1>
            <h3>
                Non è stato possibile trovare la pagina. 
                <Link to="/login"> Indietro</Link>
            </h3>
        </Container>
    )

}
