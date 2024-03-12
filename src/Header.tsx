import { Col, Container, Nav, NavDropdown, Navbar, Row } from "react-bootstrap";
import "./Header.css"
import psalogo from "./assets/logo.png"
import { Link } from "react-router-dom";
import { useState } from "react";
function Header() {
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
                    <Navbar.Brand> <Link to="/start">
                        <span className="message-font-one">PSA </span>
                        <span className="message-font-two">ARCHITEKTUR</span>
                    </Link></Navbar.Brand>
                    <Navbar.Toggle onClick={() => toggleNavbar()}> <span className="navbar-icon"></span></Navbar.Toggle>
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="/start" className="text-light message-font-one"> Home</Nav.Link>
                            <Nav.Link href="/ueber-uns" className="text-light message-font-one" >Über uns</Nav.Link>
                            <Nav.Link href="/kontakt" className="text-light message-font-one" >Kontakt</Nav.Link>
                            <NavDropdown title="Bauweisen" id="text-light" className="text-light message-font-one">
                                <NavDropdown.Item href="" ></NavDropdown.Item>
                                <NavDropdown.Item href="/modulares-bauen" >Modulares Bauen</NavDropdown.Item>
                                <NavDropdown.Item href="" >Elementiertes Bauen</NavDropdown.Item>
                                <NavDropdown.Item href="" >Sanierung</NavDropdown.Item>
                            </NavDropdown>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>



        </>

    )
}
export default Header;