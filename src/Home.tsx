import { useState } from "react";
import {
    Button,
    Card,
    Carousel,
    Col,
    Container,
    Nav,
    NavDropdown,
    Navbar,
    Row,
} from "react-bootstrap";
import "./Home.css";
import psalogo from "./assets/logo.png";
import Header from "./Header";
import imgArch1 from "./assets/psacontent/element1.jpg";
import imgArch2 from "./assets/psacontent/element6.jpg";
import imgArch3 from "./assets/psacontent/element7.jpg";
import imgArrow from "./assets/arrow.png";
import imgOrganigramm from "./assets/psacontent/organigramm.png";


import Footer from "./Footer";
import Blackcontent from "./components/Blackcontent";
import Whitecontent from "./components/Whitecontent";
import Blackcontentcenter from "./components/BlackcontentCenter";
import Imagethumbnail from "./components/Imagethumbnail";
import PSAArchitecture from "./components/PSAArchitektur";

function Home() {
    const [index, setIndex] = useState(0);

    const handleSelect = (selectedIndex: number) => {
        setIndex(selectedIndex);
    };
    return (
        <>
            <Container fluid>

                <Header />


                <Blackcontentcenter title="PSA" text1="Projektentwicklung, Sanierung, Architektur" />


                <Row className="mt-5">
                    <Col></Col>
                    <Col xs={10} sm={10} md={10} lg={10} xl={5} className="home-bg-dark">
                        <Carousel activeIndex={index} onSelect={handleSelect} >
                            <Carousel.Item>
                                <img src={imgArch1} className="carousel-img" />
                                <Carousel.Caption className="carousel-text-bg">
                                    <h3 className="message-font-one">Projekt Entwicklung</h3>
                                    <p>
                                        Von der Vision zur Wirklichkeit
                                    </p>
                                </Carousel.Caption>
                            </Carousel.Item>

                            <Carousel.Item>
                                <img src={imgArch2} className="carousel-img" />
                                <Carousel.Caption className="carousel-text-bg">
                                    <h3 className="message-font-one">Sanierung</h3>
                                    <p>
                                        Verwandeln des Alten in Außergewöhnliches
                                    </p>
                                </Carousel.Caption>
                            </Carousel.Item>
                            <Carousel.Item>
                                <img src={imgArch3} className="carousel-img" />
                                <Carousel.Caption className="carousel-text-bg">
                                    <h3 className="message-font-one">Architektur</h3>
                                    <p>
                                        Zukunft mit Vision gestalten
                                    </p>
                                </Carousel.Caption>
                            </Carousel.Item>
                        </Carousel>
                    </Col>
                    <Col></Col>
                </Row>

                <Row className="home-font mt-5 ">
                    <Col></Col>
                    <Col xs={10} md={5} className="text-justify">
                        <p>
                            In jeder Lebensphase wird gewohnt. Bedürfnisse und Ansprüche sind jedoch über die Lebensphasen keine Konstante und bedürfen der Anpassung.
                            Auch die Rahmenbedingungen in denen Wohnen realisiert werden kann und muss, verändern sich laufend.
                            Herausforderungen, ähnlich wie die heutigen, hat es auch zu anderen Zeitepochen gegeben.
                            So ist zur Zeit der Industrialisierung der Bedarf an Wohnraum in den industriellen Ballungszentren, wie bspw. dem Ruhrgebiet, in kurzer Zeit enorm gestiegen und hat große soziale Nöte erzeugt
                        </p>
                    </Col>
                    <Col></Col>
                </Row>
                <Row className="justify-content-center">
                    <Col xs={10} sm={10} md={10} lg={5}>
                        <PSAArchitecture></PSAArchitecture>
                    </Col>
                </Row>

                <Row className="home-font mt-5">
                    <Col></Col>
                    <Col xs={10} md={10} lg={3} className="text-center center-content button-erst">
                        <p className="my-font-one">
                            <a href="/ueber-uns" className="a-whitebg" style={{ fontSize: "25px" }}> Mehr über das Büro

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
            </Container>
        </>
    );
}
export default Home;
