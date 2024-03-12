
import { Col, Row, } from "react-bootstrap";
import "./Imageboard.css";

function Imageboard(props: any) {

    //style="width: 300px; height: 337px; object-fit: cover;"
    return (
        <>
            <Row className="home-font mt-5">
                <Col></Col>
                <Col xs={10} md={5} className="text-justify ">
                    <h3>{props.title}</h3>
                    <p>
                        {props.text}
                    </p>
                </Col>
                <Col></Col>
            </Row>
            <Row className="home-font justify-content-center ">
                <img
                    src={props.image}
                    className="text-center saturation-hover my-dropshadow"
                    style={{ minWidth: "400px", height: "400px", objectFit: "cover" }}
                />
            </Row>

        </>
    );
}
export default Imageboard;
