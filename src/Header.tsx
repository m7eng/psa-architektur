import { Col, Container, Nav, NavDropdown, Navbar, Row } from "react-bootstrap";
import "./Header.css"
import psalogo from "./assets/logo.png"
import { Link } from "react-router-dom";
import { useState } from "react";
function Home() {
    const [expanded, setExpanded] = useState<boolean>(false);

    // Funktion zum Umschalten des Expanded-Zustands
    const toggleNavbar = () => setExpanded(!expanded);

    // Funktion zum Schließen der Navbar, wenn ein Link geklickt wird
    const closeNavbar = () => setExpanded(false);
    const openNavbar = () => setExpanded(true);

    return (
        <>

            <Navbar expand="lg" className="header-background" data-bs-theme="dark" expanded={expanded} fixed="top">
                <Container fluid className="mx-5 ">
                    <Navbar.Brand> <Link to="/home">
                        <span className="message-font-one">PSA </span>
                        <span className="message-font-two">ARCHITEKTUR</span>
                    </Link></Navbar.Brand>
                    <Navbar.Toggle onClick={() => toggleNavbar()}> <span className="navbar-icon"></span></Navbar.Toggle>
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="/home" className="text-light message-font-one"> <a href="" className="">Home</a></Nav.Link>
                            <Nav.Link href="/home" className="text-light message-font-one" ><a href="" className="">Über uns</a></Nav.Link>
                            <Nav.Link href="/home" className="text-light message-font-one" ><a href="" className="">Architektur</a></Nav.Link>
                            <Nav.Link href="/home" className="text-light message-font-one" ><a href="" className="">Kontakt</a></Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            


        </>

    )
}
export default Home;