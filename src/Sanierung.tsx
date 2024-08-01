
import { Col, Row, } from "react-bootstrap";
import "./About.css";
import Header from "./Header";
import Footer from "./Footer";
import Aboutcard from "./components/Aboutcard";
import Blackcontent from "./components/Blackcontent";
import img1 from "./assets/psacontent/sanierung/san1.png"
import img2 from "./assets/psacontent/sanierung/san2.png"
import img3 from "./assets/psacontent/sanierung/san3.png"
import img4 from "./assets/psacontent/sanierung/san4.png"
import imgArrow from "./assets/arrow.png";

import Imagethumbnail from "./components/Imagethumbnail";


function Sanierung() {

    return (
        <>
            <Row className="mb-1">
                <Header />
            </Row>

            <Blackcontent title="Sanierung"
                text1="Das Architekturbüro PSA bietet professionelle Sanierungsdienstleistungen an, um bestehende Gebäude zu modernisieren und ihre Lebensdauer zu verlängern. Das Büro entwickelt maßgeschneiderte Lösungen, die sowohl ästhetisch als auch funktional überzeugen. Mit einem Fokus auf Nachhaltigkeit und Effizienz verwandeln wir alte Strukturen in zeitgemäße, energieeffiziente Bauwerke." image={img1} />


            <Blackcontent title="Realisierte Beispiele" />

            <Row className="center-content mx-2">
                <Col className="mx-2" >
                    <Imagethumbnail image={img1} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={img2} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={img3} />
                </Col>

                <Col className="mx-2" >
                    <Imagethumbnail image={img4} />
                </Col>
            </Row>

            <Row className="home-font mt-5">
                <Col></Col>
                <Col xs={10} md={10} lg={3} className="text-center center-content button-erst">
                    <p className="my-font-one">
                        <a href="/kontakt" className="a-whitebg" style={{ fontSize: "25px" }}>Vereinbarung Kostenfreies Erstgespräch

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

        </>
    );
}
export default Sanierung;
