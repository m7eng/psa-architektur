import { Col, Row } from "react-bootstrap";
import "./BlackcontentCenter.css";

function Blackcontentcenter(props: any) {
    return (
        <Row style={{ maxWidth: "100%" }} className="center-content">
            <Row className="home-font blackcontentcenter-background">
                <Col></Col>
                <Col xs={10} md={8} className="text-center">
                    <h3>{props.title}</h3>
                    {props.text1 && <p>{props.text1}</p>}
                    {props.text2 && <p>{props.text2}</p>}
                    {props.text3 && <p>{props.text3}</p>}
                </Col>
                <Col></Col>
            </Row>
            {props.image && (
                <Row className="blackcontentcenter-background justify-content-center py-2">
                    <img src={props.image} className="text-center" style={{ maxWidth: "800px" }} />
                </Row>
            )}
        </Row>
    );
}
export default Blackcontentcenter;
