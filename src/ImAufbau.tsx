
import { Col, Row, } from "react-bootstrap";
import "./ImAufbau.css";
import Header from "./Header";
import Footer from "./Footer";
import Whitecontent from "./components/Whitecontent";


function ImAufbau() {

    return (
        <>
            <Row className="mb-1">
                <Header />
            </Row>
            <br></br>
            <br></br>
            <br></br>
            
            <Whitecontent title="Seite im Aufbau" text1="Seite befindet sich im Aufbau und wird bald Vergfügbar sein."/>

            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>

            <br></br>

            <Row className="mt-5 footerFixed">
                <Footer />
            </Row>

        </>
    );
}
export default ImAufbau;
