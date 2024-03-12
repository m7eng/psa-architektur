import { useState } from 'react';
import { Col, Row } from "react-bootstrap";
import "./Contact.css"

import Header from "./Header";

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
            </Row>

            <Row className="home-font">
                <Col className="aboutcard  mb-2" >
                    <Aboutcard name="Kontakt" avatar={imgTelephone} />
                </Col>
    
            </Row>

            <Row className="center-content">
                <Blackcontent title = "" image={imgTelephone} text="" />
            </Row>

            <Row style={{ minHeight: "50vh" }}></Row>

            <Row className="mt-5">
                <Footer />
            </Row>
        </>

    )
}
export default Contact;