
import { Col, Row, } from "react-bootstrap";
import "./About.css";
import Header from "./Header";
import Footer from "./Footer";
import Aboutcard from "./components/Aboutcard";
import Blackcontent from "./components/Blackcontent";
import avatar1 from "./assets/avatar1.png"
import avatar2 from "./assets/avatar2.png";
import avatar3 from "./assets/avatar3.png";
import building from "./assets/building1.png"


function Sanierung() {

    return (
        <>
            <Row className="mt-5 mb-5">
                <Header />
            </Row>


            <Row className="center-content" style={{color:"black"}}>
               IM AUFBAU
            </Row>

            <Row style={{ minHeight: "100vh" }}></Row>

            <Row className="mt-5">
                <Footer />
            </Row>

        </>
    );
}
export default Sanierung;
