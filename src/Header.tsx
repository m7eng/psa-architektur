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
                        <span className="message-font-two-sm">Projektentwicklung</span>
                    </Link></Navbar.Brand>
                    <Navbar.Toggle onClick={() => toggleNavbar()}> <span className="navbar-icon"></span></Navbar.Toggle>
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="/start" className="text-light message-font-one"> Home</Nav.Link>

                            <Nav.Link href="/ueber-uns" className="text-light message-font-one" >Das Büro</Nav.Link>
                            <Nav.Link href="/novivu" className="text-light message-font-one"> Novivu</Nav.Link>
                            <NavDropdown title={<span style={{ color: "#FFFF" }}>Bauweisen</span>} id="navbarScrollingDropdown" className="message-font-one ">
                                
                                <NavDropdown.Item href="/plattformbauweise" className="text-light message-font-one" >Plattform Bauweise</NavDropdown.Item>
                                <NavDropdown.Item href="/elementiertebauweise" className="text-light message-font-one" >Elementierte Bauweise</NavDropdown.Item>
                                <NavDropdown.Item href="/modularebauweise" className="text-light message-font-one" >Modulare Bauweise</NavDropdown.Item>
                            </NavDropdown>

                            <NavDropdown title={<span style={{ color: "#FFFF" }}>Sonstiges</span>} id="navbarScrollingDropdown" className="message-font-one header-hidden ">
                                <NavDropdown.Item href="/start" className="text-light message-font-one" >Möbelprojekte</NavDropdown.Item>
                                <NavDropdown.Item href="/start" className="text-light message-font-one" >Kooperierende Unternehmen</NavDropdown.Item>
                            </NavDropdown>
                            <Nav.Link href="/sanierung" className="text-light message-font-one">Sanierung</Nav.Link>
                            <Nav.Link href="/kontakt" className="text-light message-font-one" >Kontakt</Nav.Link>


                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>



        </>

    )
}
export default Header;
