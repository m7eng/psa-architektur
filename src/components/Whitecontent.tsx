
import { Col, Row, } from "react-bootstrap";
import "./Whitecontent.css";
function Whitecontent(props: any) {
    return (
        <>
            <Row style={{ maxWidth: "100%" }} className="mt-2 center-content whitecontent-bg " >
                <Row className="home-font">
                    <Col></Col>
                    <Col xs={10} md={8} className="text-justify ">
                        <h3 className="text-start">{props.title}</h3>
                        <p>
                            {props.text1}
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
                <Row className="my-font-one justify-content-center ">
                    <img
                        src={props.image}
                        className="text-center"
                        style={{ maxWidth: "800px" }}
                    />

                </Row>
            </Row >

        </>
    );
}
export default Whitecontent;
