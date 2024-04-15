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
import imgProjekt from "./assets/project.png";
import imgSanierung from "./assets/sanierung.png";
import imgArchitektur from "./assets/architektur.png";
import Footer from "./Footer";
import Blackcontent from "./components/Blackcontent";
import Whitecontent from "./components/Whitecontent";
import Blackcontentcenter from "./components/BlackcontentCenter";

function Home() {
    const [index, setIndex] = useState(0);

    const handleSelect = (selectedIndex: number) => {
        setIndex(selectedIndex);
    };
    return (
        <>
            <Container fluid>

                <Header />

                <Blackcontentcenter title="PSA Architektur" text1="Projektentwicklung, Sanierung, Architektur" />

                <Row className="mt-5">
                    <Col></Col>
                    <Col xs={10} md={10} className="home-bg-dark ">
                        <Carousel activeIndex={index} onSelect={handleSelect}>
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
                                        Gestalten Sie Zukunft mit Vision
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
                            In jeder Lebensphase wird gewohnt.  Bedürfnisse und Ansprüche sind jedoch über die Lebensphasen keine Konstante und bedürfen der Anpassung.
                            Auch die Rahmenbedingungen in denen Wohnen realisiert werden kann und muss, verändern sich laufend.
                            Herausforderungen, ähnlich wie die heutigen, hat es auch zu anderen Zeitepochen gegeben.
                            So ist zur Zeit der Industrialisierung der Bedarf an Wohnraum in den industriellen Ballungszentren, wie bspw. dem Ruhrgebiet, in kurzer Zeit enorm gestiegen und hat große soziale Nöte erzeugt

                        </p>
                    </Col>
                    <Col></Col>
                </Row>

                <Whitecontent title="Projekt Entwicklung" text1="Mein Architekturbüro spezialisiert sich auf die umfassende Entwicklung von Bauprojekten. Ich biete individuelle Konzepterstellung, detaillierte Planungsprozesse und eine nahtlose Umsetzung. Mit Fokus auf nachhaltige und innovative Lösungen transformieren ich Ihre Ideen in einzigartige, funktionale und ästhetisch ansprechende Bauwerke." image={imgProjekt} />
                <Whitecontent title="Sanierung" text1="Ich biete umfassende Sanierungsdienstleistungen, die darauf abzielen, den Wert und die Lebensdauer bestehender Bauten zu steigern. Ich setze modernste Technologien und Materialien ein, um Energieeffizienz, Funktionalität und Ästhetik zu verbessern, während ich gleichzeitig den historischen Charakter und die Strukturintegrität bewahre." image={imgSanierung} />
                <Whitecontent title="Architektur" text1="Ich setze auf zukunftsweisende Konzepte, um den Anforderungen moderner Bauvorhaben gerecht zu werden. Meine Expertise erstreckt sich über modulare Bauweise, elementiertes Bauen und Plattformbauweise, mit denen ich Flexibilität, Effizienz und Nachhaltigkeit in unsere Projekte integriere." image={imgArchitektur} />


                <Row className="home-font mt-5 ">
                    <Col></Col>
                    <Col xs={10} md={5} className="text-justify center-content">
                        <p className="my-font-one">
                            <a href="/kontakt" className="a-whitebg" style={{ fontSize: "25px" }}>Nehmen Sie jetzt Kontakt mit mir auf</a>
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
