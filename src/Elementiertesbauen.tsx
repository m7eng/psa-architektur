
import { Col, Offcanvas, Row, } from "react-bootstrap";
import Header from "./Header";
import Footer from "./Footer";
import im8 from "./assets/psacontent/elementiert/gebautesbespie.jpg"
import { useState } from "react";
import Blackcontent from "./components/Blackcontent";
import Imagethumbnail from "./components/Imagethumbnail";
import Imagemainthumbnail from "./components/Imagemainthumbnail";
import Whitecontent from "./components/Whitecontent";
import im9 from "./assets/psacontent/2024-06-19_15-50.png"
import imgArrow from "./assets/arrow.png";


function Elementiertebauweise() {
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
            <Blackcontent title="Elementierte Bauweise"
                text1="Bei der elementierten Bauweise werden die Wände vollständig in einem Werk vorgefertigt, einschließlich der Integration von Leerrohren für Elektroinstallationen und Dosen für Schalter und Steckdosen. Dies erfordert eine vollständige Elektroplanung im Voraus. Die vorgefertigten Wände werden dann mithilfe eines Schwerlastkrans auf der Baustelle montiert, möglicherweise zusammen mit vorgefertigten Decken- und Dachelementen. Dieser Ansatz ähnelt dem Zusammenbau eines Baukastens, bei dem das Haus aus vorgefertigten Einzelteilen vor Ort zusammengesetzt wird." />



            <Whitecontent title="Realisierte Projekte" image={im8} text1="Fertigstellung 2000, Holzrahmebau, Fertigung durch Fa. Finnholz, Lienen / Zimmerei Weihmann, Ahnsen" />


            <Whitecontent title="Gemeindezentrum Obernkirchen / Vehlen"
                image={im9}
                text1="
            Bei dem vorliegenden Bauvorhaben handelt es sich um den Neubau eines Gemeindezentrums, bestehend aus einem zweigeschossigen Gebäude mit einer Wohnung im Obergeschoß und öffentlicher Nutzung im Erdgeschoß sowie einem vom Erdgeschoß aus zugänglichen Gemeindesaal.
            Das Gebäude wurde in Holztafelbauweise errichtet. Die Geschoßdecken sind Holzbalkendecken (BSH bzw. FSH-Balken) mit tragender Beplankung aus BFU-Platten. Das Dach des Wohnhauses ist eine Pfettendachkonstruktion, die über das Saaldach teilweise frei auskragt. Das Saaldach wird durch zwei Gratbinder und einen Dreigelenkrahmen, jeweils Brettschichtholz, getragen.
            "
            />
            <Whitecontent title="Weitere Infos:"

                text1="Bauherr: Landeskirche Schaumburg-Lippe"

                text2="Entwurf: Dipl.-Ing. Holger Gurcke, Bad Eilsen"

                text3="Tragwerksplanung: Ingenieurbüro kgs, Hildesheim"

                text4="Ausführung: Rolf Barkmann GmbH, Lienen"

                text5="Fertigstellung: 1997"

                text6="Bauwerksabmessungen: Länge / Breite: 20,0 m / 20,0 m"

                text7="Bauweise: Holztafelbauweise"

            />
            <Blackcontent title="Video elementiertes bauen" />
            <Row className="center-content pt-5" style={{ maxWidth: "800px" }}>
                <iframe width="560" height="400" src="https://www.youtube.com/embed/NPAaqAniCeU?rel=0" ></iframe>
            </Row>




            <Row className="home-font mt-5">
                    <Col></Col>
                    <Col xs={10} md={10} lg={3} className="text-center center-content button-erst">
                        <p className="my-font-one">
                            <a href="/modularebauweise" className="a-whitebg" style={{ fontSize: "25px" }}>Zur Modularen Bauweise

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
export default Elementiertebauweise;
