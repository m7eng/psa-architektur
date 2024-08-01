
import { Col, Row, } from "react-bootstrap";
import "./AltWhitecontent.css";
function AltWhitecontent(props: any) {
    return (
        <>
            <Row className="mt-2 center-content whitecontent-bg content-width home-font" style={{ maxWidth: "50%", margin: "0 auto" }}>

                {/* Spalte für den Text, nimmt 8 von 12 möglichen Spalten auf mittleren und größeren Bildschirmen ein */}
                <Col xs={12} md={8} className="text-justify">
                    <h3 className="text-start">{props.title}</h3>
                    <p>{props.text1}</p>
                    <p>{props.text2}</p>
                    <p>{props.text3}</p>
                    <p>{props.text4}</p>
                    <p>{props.text5}</p>
                    <p>{props.text6}</p>
                    <p>{props.text7}</p>
                    <p>{props.text8}</p>
                    <p>{props.text9}</p>
                    <p>{props.text10}</p>
                </Col>
                                {/* Spalte für das Bild, nimmt 4 von 12 möglichen Spalten auf mittleren und größeren Bildschirmen ein */}
                                <Col xs={12} md={4} className="text-center">
                    <img
                        src={props.image}
                        style={{ maxWidth: "100%", height: "auto" }}
                        alt="Beschreibender Text"
                    />
                </Col>
            </Row>

        </>
    );
}
export default AltWhitecontent;
