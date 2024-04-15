
import { Col, Container, Row, } from "react-bootstrap";
import "./Imageboard.css";

function Imageboard(props: any) {

    //style="width: 300px; height: 337px; object-fit: cover;"
    return (
        <>
   <Container className="text-center saturation-hover my-dropshadow mt-5 mb-3">
            <Row className="home-font pt-3">
                <img
                    src={props.image}
                    className="imageboard-imagwidth"
                />
            </Row>
            <Row className="home-font">
                <Col></Col>
                <Col xs={10} md={10} className="text-justify text-center">
                <h3>{props.title}</h3>
                    <p>
                        {props.text}
                    </p>
                </Col>
                <Col></Col>
            </Row>
            </Container>
        </>
    );
}
export default Imageboard;
