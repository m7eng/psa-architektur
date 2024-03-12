import { Col, Container, Nav, NavDropdown, Navbar, Row } from "react-bootstrap";
import "./Footer.css"
import psalogo from "./assets/logo.png"
import { Link } from "react-router-dom";
import { useState } from "react";
function Footer() {


    return (
        <>

        <Row className="footer-background footer-font-one justify-content-end align-items-end px-5 pb-2">
        <Col className="mt-5">
        <Row><a href="/impressum" className="">Impressum</a></Row>
        <Row><a href="/datenschutz" className="">Datenschutz</a></Row>        
        </Col>
        <Col className="text-center small-font">  <p>&copy; 2024 PSA-Architektur. Alle Rechte vorbehalten.</p> </Col>
        <Col className="mt-5  text-end ">
        Designed by <a href="https://www.modseven.net" className="">ModSeven</a></Col>

        </Row>
            
        </>

    )
}
export default Footer;