import { Col, Container, Row } from "react-bootstrap";
import "./Message.css"
import { Link } from "react-router-dom";
function Message() {


    return (
        <>
            <Container fluid>
                <Row className="message-bg vh-100 mx-0 align-items-center">

                    <Col md={{ span: 8, offset: 2 }} className="font-shadow text-center">
                        <div className="line-top"></div>
                        <a href="" className="font-shadow">
                            <Link to="/start">
                                <Row className="justify-content-center">
                                    <Col className="message-font-one-big " xs="auto">PSA</Col>
                                    <Col xs="auto" className="d-flex flex-column justify-content-center align-items-start">
                                        <div className="message-font-two msg-type ">
                                            Projektentwicklung
                                        </div>
                                        <div className="message-font-two msg-type">Sanierung & Architektur</div>
                                      

                                    </Col>
                                </Row>

                            </Link>
                        </a>
                        <div className="line-bottom"></div>
                    </Col>
                </Row>
            </Container>


        </>

    )
}
export default Message;