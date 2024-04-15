
import { Col, Container, Row, } from "react-bootstrap";
import "./Imagethumbnail.css"

function ImageboardResize(props: any) {

    //style="width: 300px; height: 337px; object-fit: cover;"
    return (
        <>
   <Container className="text-center saturation-hover my-dropshadow mt-5 mb-3" style={{ maxWidth:"400px", minWidth: "300px", height: "380px"}}>
            <Row className="home-font pt-3">
                <img
                    src={props.image}
                    style={{ height: "300px", objectFit:"cover"}}
                    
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
export default ImageboardResize;
