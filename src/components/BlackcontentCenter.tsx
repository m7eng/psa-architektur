
import { Col, Container, Row, } from "react-bootstrap";
import "./BlackcontentCenter.css";
import avatar from "../assets/avatar3.png";

function Blackcontentcenter(props: any) {

    return (
        <>
            <Row style={{ maxWidth: "100%" }} className="center-content" >
                <Row className="home-font blackcontentcenter-background ">

                    <Col></Col>
                    <Col xs={10} md={8} className="text-center ">
                        <h3 className="text-center message-font-one" style={{ fontSize: "50px" }}>{props.title}</h3>
                        <p>
                            <div className="message-font-two" style={{ fontSize: "25px" }}>
                            {props.text1}
                            </div>
                        </p>
                        <p>
                            {props.text2}
                        </p>
                        <p>
                            {props.text3}
                        </p>
                        <p>
                            {props.text4}
                        </p>
                        <p>
                            {props.text5}
                        </p>
                        <p>
                            {props.text6}
                        </p>
                        <p>
                            {props.text7}
                        </p>
                        <p>
                            {props.text8}
                        </p>
                        <p>
                            {props.text9}
                        </p>
                        <p>
                            {props.text10}
                        </p>
                    </Col>
                    <Col></Col>
                </Row>
                <Row className="home-font blackcontent-background justify-content-center py-2 ">
                    <img
                        src={props.image}
                        className="text-center"
                        style={{ maxWidth: "800px" }}
                    />

                </Row>
            </Row>
        </>
    );
}
export default Blackcontentcenter;
