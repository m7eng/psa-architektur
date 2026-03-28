import { useState } from 'react';
import { Card, Col, ListGroup, Row } from "react-bootstrap";
import "./Contact.css"

import Header from "./Header";
import SEO from "./components/SEO";

import imgTelephone from "./assets/telephone.png"

import Footer from './Footer';
import Aboutcard from './components/Aboutcard';
import Blackcontent from './components/Blackcontent';


function Contact() {

    const [index, setIndex] = useState(0);

    const handleSelect = (selectedIndex: number) => {
        setIndex(selectedIndex);
    };
    return (
        <>
            <Row className="mt-5 mb-5">
                <Header />
            <SEO
                title="Kontakt"
                description="Kontaktieren Sie PSA Architektur in Nürnberg. Wir beraten Sie zu Projektentwicklung, Sanierung und Architektur."
                canonical="/kontakt"
            />
            </Row>

            <Row className="home-font">
                <Col className="aboutcard  mb-2" >
                    <Card style={{ maxWidth: "30rem" }} className="">
                        <Card.Img variant="top" src={imgTelephone} />
                        <Card.Body>
                            <Card.Title className="my-font-one">Kontakt</Card.Title>
                            <Card.Text>
                                <span>Öffnungszeiten</span>
                                <p>
                                    <span>Mo-Fr: 08:00 Uhr bis 16:30 Uhr</span>
                                </p>
                            </Card.Text>
                        </Card.Body>
                        <ListGroup className="list-group-flush">
                            <ListGroup.Item>
                                <Row>
                                    <Col md={3} style={{ fontWeight: "600" }}>Telefon</Col>
                                    <Col md={0}>+49 (0) 151 277 596 40</Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col md={3} style={{ fontWeight: "600" }}>E-Mail</Col>
                                    <Col md={0}><a className="a-whitebg" href="mailto:Architektur@BueroPSA.org?subject=Anfrage von Webseite">Architektur@BueroPSA.org</a></Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Col md={10} style={{ fontWeight: "600" }}>Büroanschrift</Col>
                                <Col md={10}>Architekturbüro PSA</Col>
                                <Col md={10}>Lindenstraße 14 </Col>
                                <Col md={10}>96163 Gundelsheim </Col>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Col md={10} style={{ fontWeight: "600" }}>Regionalbüro</Col>
                                <Col md={10}>Architekturbüro PSA</Col>
                                <Col md={10}>Godesberger Allee 139</Col>
                                <Col md={10}>53175 Bonn</Col>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
            <Row style={{ minHeight: "50vh" }}></Row>

            <Row className="mt-5">
                <Footer />
            </Row>
        </>

    )
}
export default Contact;