import { Col, Row } from "react-bootstrap";
import Header from "../Header";
import SEO from "../components/SEO";
import Footer from "../Footer";
import Blackcontent from "../components/Blackcontent";
import Whitecontent from "../components/Whitecontent";
import Imagethumbnail from "../components/Imagethumbnail";
import "./Blog1.css";

import blog1 from "../assets/psacontent/blog1.jpg";
import blog2 from "../assets/psacontent/blog2.jpg";
import blog3 from "../assets/psacontent/blog3.jpg";
import blog4 from "../assets/psacontent/blog4.jpg";

function Blog1() {
    return (
        <>
            <Header />
            <SEO
                title="Neubau Nürnberg – Zweifamilienhaus"
                description="PSA Architektur realisiert ein zweigeschossiges Zweifamilienhaus in Nürnberg in nachhaltiger Massivbauweise. Fertigstellung Juni 2026."
                canonical="/blog/1"
            />

            <Blackcontent
                title="Neubau Nürnberg — Zweifamilienhaus"
                text1="16. März 2026 · Projektentwicklung"
                text2="Im Herzen von Nürnberg realisiert PSA Architektur ein zweigeschossiges Zweifamilienhaus in zeitgemäßer Massivbauweise. Das Projekt verbindet funktionale Grundrisse mit hochwertiger Materialität und einem klaren, zurückhaltenden Erscheinungsbild, das sich sensibel in die bestehende Bebauung einfügt."
                text3="Das Gebäude befindet sich derzeit im Bau. Beide Wohneinheiten verfügen über großzügige Wohn- und Essbereiche sowie private Außenbereiche. Die kompakte Kubatur minimiert Wärmeverluste und erfüllt den KfW-40-Standard."
                image={blog1}
            />

            <Whitecontent
                title="Konzept & Planung"
                text1="Die städtebauliche Setzung orientiert sich an der vorhandenen Traufhöhe und nimmt die Fluchten der Nachbarbebauung auf. Ein schmaler Versatz der Fassade gliedert das Volumen und verleiht dem Gebäude eine klare Gliederung."
                text2="Im Erdgeschoss befindet sich die barrierefreie Wohneinheit mit direktem Gartenzugang. Das Obergeschoss erschließt eine kompakte Galerie, die Wohnen und Arbeiten verbindet. Die Fassade ist als hinterlüftete Holzverkleidung in geräucherter Lärche geplant."
            />

            <Row className="center-content mx-2">
                <Col className="mx-2">
                    <Imagethumbnail image={blog2} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={blog3} />
                </Col>
                <Col className="mx-2">
                    <Imagethumbnail image={blog4} />
                </Col>
            </Row>

            <Whitecontent
                title="Nachhaltigkeit & Bauweise"
                text1="Sämtliche Baustoffe werden nach Kriterien der Kreislaufwirtschaft ausgewählt. Die Haustechnik setzt auf eine Luftwärmepumpe in Kombination mit einer Photovoltaikanlage auf dem Satteldach, was eine nahezu autarke Energieversorgung ermöglicht."
                text2="Die Fertigstellung beider Einheiten ist für Juni 2026 vorgesehen. PSA Architektur übernimmt die Leistungsphasen 1–8 gemäß HOAI."
            />

            <div style={{ height: "100px" }} />

            <Footer />
        </>
    );
}
export default Blog1;
