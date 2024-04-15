
import { Col, Offcanvas, Row, } from "react-bootstrap";
import Header from "./Header";
import Footer from "./Footer";
import mod1 from "./assets/psacontent/mod1.jpg"
import mod2 from "./assets/psacontent/mod2.jpg"
import mod3 from "./assets/psacontent/mod3.jpg"

import element1 from "./assets/psacontent/element1.jpg"
import element2 from "./assets/psacontent/element2.jpg"
import element3 from "./assets/psacontent/element3.jpg"
import element4 from "./assets/psacontent/element4.jpg"
import element5 from "./assets/psacontent/element5.jpg"
import element6 from "./assets/psacontent/element6.jpg"
import element7 from "./assets/psacontent/element7.jpg"
import element8 from "./assets/psacontent/element8.jpg"
import element9 from "./assets/psacontent/element9.jpg"
import element10 from "./assets/psacontent/element10.jpg"
import element11 from "./assets/psacontent/element11.jpg"
import element12 from "./assets/psacontent/element12.jpg"

import modbw1 from "./assets/psacontent/bspmod1.png"
import modbw2 from "./assets/psacontent/bspmod2.png"
import modbw3 from "./assets/psacontent/bspmod3.png"

import im1 from "./assets/psacontent/planungegwghbd.png"
import im2 from "./assets/psacontent/pflegezimmerm11.png"
import im3 from "./assets/psacontent/photo_2024-04-08_21-26-53.jpg"
import im4 from "./assets/psacontent/photo_2024-04-08_21-26-53 (2).jpg"
import im5 from "./assets/psacontent/photo_2024-04-08_21-26-53 (3).jpg"
import im6 from "./assets/psacontent/photo_2024-04-08_21-26-54.jpg"
import im7 from "./assets/psacontent/photo_2024-04-08_21-26-54 (2).jpg"
import im8 from "./assets/psacontent/gebautesbespie.jpg"




import Imageboard from "./components/Imageboard";
import { useState } from "react";
import Whitecontent from "./components/Whitecontent";
import Blackcontent from "./components/Blackcontent";
import ImageboardResize from "./components/ImageboardResize";
import Imagethumbnail from "./components/Imagethumbnail";


function Gallerie() {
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




            <Blackcontent title="Gallerie" />

            <Whitecontent title="Modulares Bauweise" />

            <Row className="center-content mx-2">
                <Col className="mx-2">
                    <Imagethumbnail image={modbw1} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={modbw2} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={modbw3} />
                </Col>
            </Row>

            <Whitecontent title="Animationen Modulare Bauweise" />

            <Row className="center-content mx-2">
                <Col className="mx-2">
                    <Imagethumbnail image={mod1} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={mod2} />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={mod3} />
                </Col>
            </Row>
            <Whitecontent title="Beispiele Modulare Bauweise" />

            <Row className="center-content mx-2">
                <Col className="mx-2">
                    <Imagethumbnail image={im3} text="Beispiel 1 Mikrohaus" />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={im4} text="Beispiel 2 Mikrohaus" />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={im5} text="Mikrohaus, Innenperspektive" />
                </Col>
                <Col className="mx-2" >
                    <Imagethumbnail image={im6} text="Mikrohaus aus 4 Modulen" />
                </Col>

            </Row>

            <Whitecontent title="Plattformbauweise / Elementiertes Bauen" />

            <Row className="center-content mx-2">
                <Col className="mx-2">
                    <Imagethumbnail image={element1} />
                </Col>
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
                    <Imagethumbnail image={element10} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element11} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={element12} />
                </Col>


            </Row>

            <Whitecontent title="Weitere Beispiele" />

            <Row className="center-content mx-2">
                <Col className="mx-2">
                    <Imagethumbnail image={im8} text="Gebautes Beispiel zweier Doppelhaushälften 5 WE" />
                </Col>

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
export default Gallerie;
