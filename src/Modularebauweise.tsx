
import { Col, Container, Offcanvas, Row, } from "react-bootstrap";
import Header from "./Header";
import Footer from "./Footer";

import { useState } from "react";
import Whitecontent from "./components/Whitecontent";
import Blackcontent from "./components/Blackcontent";

import imgArrow from "./assets/arrow.png";
import Imagethumbnail from "./components/Imagethumbnail";

import imgMaxim from "./assets/maximecol.png"

import einfam1 from "./assets/psacontent/modular/einfamilienhaeuser/1_efhmodulmodell.png"
import einfam2 from "./assets/psacontent/modular/einfamilienhaeuser/2_orthjogonmodell.png"
import einfam3 from "./assets/psacontent/modular/einfamilienhaeuser/3_mod1.jpg"
import einfam4 from "./assets/psacontent/modular/einfamilienhaeuser/4_nod2.jpg"
import einfam5 from "./assets/psacontent/modular/einfamilienhaeuser/5_md.jpg"

import mehrfam1 from "./assets/psacontent/modular/mehrfamilienhaeuser/1_bspgeschoss.png"
import mehrfam2 from "./assets/psacontent/modular/mehrfamilienhaeuser/2_wohnen9we.png"
import mehrfam3 from "./assets/psacontent/modular/mehrfamilienhaeuser/3_bspmod1.png"
import mehrfam4 from "./assets/psacontent/modular/mehrfamilienhaeuser/4_appartmentbsp.png"
import mehrfam5 from "./assets/psacontent/modular/mehrfamilienhaeuser/5_pflegebsp.png"
import mehrfam6 from "./assets/psacontent/modular/mehrfamilienhaeuser/6_planungegwghbd.png"
import mehrfam7 from "./assets/psacontent/modular/mehrfamilienhaeuser/7_bspplanungegwohn.png"
import mehrfam8 from "./assets/psacontent/modular/mehrfamilienhaeuser/8_bspwohnanimation.png"

import mikrohauser1 from "./assets/psacontent/modular/mikrohaeuser/1_modellmikro.png"
import mikrohauser2 from "./assets/psacontent/modular/mikrohaeuser/2_bspmikro.png"
import mikrohauser3 from "./assets/psacontent/modular/mikrohaeuser/3_photo_2024-04-08_21-26-53 (3).jpg"
import mikrohauser4 from "./assets/psacontent/modular/mikrohaeuser/4_photo_2024-04-08_21-26-53.jpg"
import mikrohauser5 from "./assets/psacontent/modular/mikrohaeuser/5_apartmentmodul1112.png"

import hot1 from "./assets/psacontent/modular/sonderbauten/hotels/1_bsphotel.jpg"
import hot2 from "./assets/psacontent/modular/sonderbauten/hotels/2_modelpflegeam11.png"

import pflg1 from "./assets/psacontent/modular/sonderbauten/pflegeeinrichtungen/1_modelpflegeam11.png"
import pflg2 from "./assets/psacontent/modular/sonderbauten/pflegeeinrichtungen/2_modelpflege.png"
import pflg3 from "./assets/psacontent/modular/sonderbauten/pflegeeinrichtungen/3_pflegezimmerm11.png"
import pflg4 from "./assets/psacontent/modular/sonderbauten/pflegeeinrichtungen/4_bsparpartmenthaus.png"
import Imagemainthumbnail from "./components/Imagemainthumbnail";



function Modularebauweise() {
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
            <Row className="mb-1">
                <Header />
            </Row>

            <Blackcontent title="Modulare Bauweise"
                text1="Bei der modularen Bauweise werden nicht nur Wände, sondern komplette Raummodule in einem Werk vorgefertigt, die entweder einen ganzen Raum oder Teile eines Raumes umfassen. Diese Module werden so gestaltet, dass sie auf der Baustelle zu den gewünschten Nutzungseinheiten zusammengesetzt werden können. Sie sind innen bereits zu bis zu 95% fertiggestellt. Nach der Montage werden die Stoßstellen nachgearbeitet und gegebenenfalls Leitungen verbunden, während die Fassade vor Ort gefertigt wird. Die Montage kann entweder auf einem Streifenfundament oder einer Keller- oder Tiefgaragendecke erfolgen, und es ist möglich, bis zu 5 Geschosse oder sogar höher in Einzelzulassungen zu bauen. " />




            <Blackcontent title="Projektierte Beispiele" text1="Modular zusammengesteztes Einfamilienhaus (Animation)" image={einfam3} />
            <Row className="center-content mx-2">

                <Col className="mx-2">
                    <Imagethumbnail image={einfam1} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={einfam2} />
                </Col>

                <Col className="mx-2" >
                    <Imagethumbnail image={einfam4} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={einfam5} />
                </Col>
            </Row>


            <Blackcontent title="Mehrfamhaus, Zwei Vollgeschossen und Staffelgeschoss (mit 9 WE) (Animation)" image={mehrfam8} />


            <Row className="center-content mx-2">
                <Col className="mx-2">
                    <Imagethumbnail image={mehrfam1} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={mehrfam2} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={mehrfam3} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={mehrfam4} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={mehrfam5} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={mehrfam6} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={mehrfam7} />
                </Col>


            </Row>


            <Blackcontent title="Mikrohaus aus 4 Modulen mit c.a 80qm, Energetisch outark" image={mikrohauser2} />

            <Row className="center-content mx-2">
                <Col className="mx-2">
                    <Imagethumbnail image={mikrohauser1} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={mikrohauser3} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={mikrohauser4} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={mikrohauser5} />
                </Col>
            </Row>



            <Blackcontent title="Modulare Hotellösungen mit bis zu 5 Geschossen, variable Zimmerzahl" image={hot1} />
            <Row className="center-content mx-2">


            </Row>
            <Blackcontent title="Modulare Pflegeeinrichtungen mit bis zu 5 Geschossen, Zimmerzahl Variabel" image={pflg1} />

            <Row className="center-content mx-2">
                <Col className="mx-2">
                    <Imagethumbnail image={pflg2} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={pflg3} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={pflg4} />
                </Col>

            </Row>
            
            <Row className="home-font mt-5">
                    <Col></Col>
                    <Col xs={10} md={10} lg={3} className="text-center center-content button-erst">
                        <p className="my-font-one">
                            <a href="/sanierung" className="a-whitebg" style={{ fontSize: "25px" }}>Weiter zu Sanierung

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
export default Modularebauweise;
