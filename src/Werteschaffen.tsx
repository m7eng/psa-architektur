
import { Col, Row, } from "react-bootstrap";
import "./Werteschaffen.css";
import Header from "./Header";
import Footer from "./Footer";
import Blackcontent from "./components/Blackcontent";
import imgVermoegen from "./assets/psacontent/flyerschutz.png";

function WerteSchaffen() {

    return (
        <>
            <Row className="mb-1">
                <Header />
            </Row>
            <Row className="home-font">
                <Blackcontent title="Werte Schaffen - Werte erhalten - Werte Sichern" />

            </Row>



            <Row className="justify-content-center my-5">
                <Col xs="auto">
                    <img
                        src={imgVermoegen}
                        alt="Vermögensschutz 4.0"
                        className="vermoegen-img"
                    />
                </Col>
            </Row>
            

            <Row className="mt-5 footerFixed">
                <Footer />
            </Row>

        </>
    );
}
export default WerteSchaffen;
