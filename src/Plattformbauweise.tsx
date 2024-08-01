
import { Col, Offcanvas, Row, } from "react-bootstrap";
import Header from "./Header";
import Footer from "./Footer";


import element1 from "./assets/psacontent/plattform/1_element1.jpg"
import element2 from "./assets/psacontent/plattform/2_element.jpg"
import element3 from "./assets/psacontent/plattform/3_element3.jpg"
import element4 from "./assets/psacontent/plattform/4_element2.jpg"
import element5 from "./assets/psacontent/plattform/5_element11.jpg"
import element6 from "./assets/psacontent/plattform/6_element10.jpg"
import element7 from "./assets/psacontent/plattform/7_element7.jpg"
import element8 from "./assets/psacontent/plattform/8_element12.jpg"
import element9 from "./assets/psacontent/plattform/9_element4.jpg"
import element10 from "./assets/psacontent/plattform/10_element5.jpg"
import element11 from "./assets/psacontent/plattform/11_element8.jpg"
import element12 from "./assets/psacontent/plattform/12_elemtn.jpg"
import element13 from "./assets/psacontent/plattform/13_sdfdfss.jpg"
import element14 from "./assets/psacontent/plattform/14_sdfdfss.jpg"
import imgArrow from "./assets/arrow.png";

import element15 from "./assets/psacontent/plattform/15_bild.jpg"
import element16 from "./assets/psacontent/plattform/16_bild.jpg"
import element17 from "./assets/psacontent/plattform/17_bild.jpg"
import element18 from "./assets/psacontent/plattform/18_bild.jpg"





import Imageboard from "./components/Imageboard";
import { useState } from "react";
import Whitecontent from "./components/Whitecontent";
import Blackcontent from "./components/Blackcontent";
import ImageboardResize from "./components/ImageboardResize";
import Imagethumbnail from "./components/Imagethumbnail";
import Imagemainthumbnail from "./components/Imagemainthumbnail";
import Contact from "./Contact";


function Plattformbauweise() {
    const [show, setShow] = useState(false);
    const [myText, setMytext] = useState("");
    const [myHeading, setMyHeading] = useState("");

    const handleClose = () => setShow(false);
    const handleShow = (heading: string, text: string) => {
        setMyHeading(heading);
        setMytext(text);
        setShow(true);

    }

    return (
        <>

            <Header />




            <Blackcontent title="Plattform Bauweise"
                text1="1964 führte Mercedes-Benz die Plattformbauweise ein, ein Schritt, der entscheidend für ihren Erfolg in der Automobilfertigung und ihren wirtschaftlichen Durchbruch war. Diese innovative Methode ermöglichte es, eine gemeinsame Basisarchitektur für mehrere Modelle oder Fahrzeugtypen zu verwenden, was zu einer Senkung der Kosten pro Fahrzeug führte, da die Produktentwicklungskosten über eine größere Stückzahl verteilt werden konnten."
                text2="Dieses Prinzip habe ich auch in die Planung von Gebäuden übertragen. Hier dient die Plattform als Treppenhaus mit Fahrstuhl und definiert die vertikale Erschließung, ergänzt durch einen horizontalen Erschließungskern pro Geschoss. Auf dieser Basis können Grundrisse mit bis zu 4 Wohneinheiten pro Geschoss und einer individuell angepassten Geometrie sowie variabler Geschosszahl entwickelt werden." />



            <Blackcontent title="Realisierte Projekte" text1="Bückeburg, 2019 - 2 Blocks a 14 WE auf Tiefgarage" image={element1}/>

            <Row className="center-content mx-2">

                <Col className="mx-2">
                    <Imagethumbnail image={element2} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element3} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element4} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element5} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element6} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element7} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element8} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element9} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element10} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element11} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element12} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element13} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element14} />
                </Col>


            </Row>
            

            <Blackcontent title="Zweifamilienhaus, Dortmund" image={element15}/>
            <Row className="center-content mx-2">

                <Col className="mx-2">
                    <Imagethumbnail image={element16} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element17} />
                </Col>
            </Row>

            <Row className="home-font mt-5">
                    <Col></Col>
                    <Col xs={10} md={10} lg={3} className="text-center center-content button-erst">
                        <p className="my-font-one">
                            <a href="/elementiertebauweise" className="a-whitebg" style={{ fontSize: "25px" }}>Zur Elementierten Bauweise

                                <img
                                    src={imgArrow}
                                    alt="Mirrored"
                                    style={{
                                        height: "25px",
                                        marginLeft: "10px",
                                        transform: "scaleX(-1)"
                                    }}
                                />
                            </a>
                        </p>
                    </Col>
                    <Col></Col>
                </Row>


            <Row className="mt-5">
                <Footer />
            </Row>


            <Offcanvas show={show} onHide={handleClose} placement="bottom" >
                <Offcanvas.Header>
                    <Offcanvas.Title className='my-font-one'>{myHeading}</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body className='my-font-two'>
                    <p className=" small-font-description">
                        {myText}
                    </p>
                </Offcanvas.Body>
            </Offcanvas>

        </>
    );
}
export default Plattformbauweise;
