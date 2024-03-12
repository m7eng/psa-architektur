import { Col, Container, Row } from "react-bootstrap";
import "./Message.css"
import { Link } from "react-router-dom";
function Message() {
    return (
        <>
            <Container fluid > 
  
                <Row className="message-bg vh-100 mx-0 align-items-center">
                    <Col />
                    <Col xs={10} md={3} className="font-shadow text-center"> 
                        <div className="line-top"></div>
                        <a href="" className="font-shadow">
                            <Link to="/start">
                                <span className="message-font-one">PSA </span>
                                <span className="message-font-two">ARCHITEKTUR</span>
                            </Link>
                        </a>
                        <div className="line-bottom"></div>
                    </Col>
                    <Col />
                </Row>
      
            </Container>

        </>

    )
}
export default Message;