
import { Col, Row, } from "react-bootstrap";
import "./Blackcontent.css";
import avatar from "../assets/avatar3.png";

function Blackcontent(props:any) {

    return (
        <>
            <Row className="home-font mt-5 home-text-bg ">
                <Col></Col>
                <Col xs={10} md={5} className="text-justify ">
                    <h3>{props.title}</h3>
                    <p>
                       {props.text}
                    </p>
                </Col>
                <Col></Col>
            </Row>
            <Row className="home-font home-text-bg justify-content-center ">
                <img
                    src={props.image}
                    className="text-center"
                    style={{ maxWidth: "800px" }}
                />
            </Row>

        </>
    );
}
export default Blackcontent;
