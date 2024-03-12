
import { Col, Row, } from "react-bootstrap";
import "./Whitecontent.css";
import avatar from "../assets/avatar3.png";

function Whitecontent(props:any) {

    return (
        <>
            <Row className="home-font my-font-two  mt-5">
                <Col></Col>
                <Col xs={10} md={5} className="text-justify ">
                    <h3>{props.title}</h3>
                    <p className="my-small-font">
                       {props.text}
                    </p>
                </Col>
                <Col></Col>
            </Row>
            <Row className="my-font-one justify-content-center ">
                <img
                    src={props.image}
                    className="text-center"
                    style={{ maxWidth: "800px" }}
                />
            </Row>

        </>
    );
}
export default Whitecontent;
